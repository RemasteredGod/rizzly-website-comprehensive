import 'dotenv/config';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { nanoid } from 'nanoid';
import { renderWelcomeEmail } from './email.js';

const app = new Hono();
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

app.use('*', cors({ origin: ['https://rizzly.live', 'http://localhost:5173'] }));

// Derive a friendly first name. Prefers an explicit firstName if provided,
// otherwise pulls the first alphabetic chunk from the email local-part.
// Falls back to "there" so greetings never render blank.
function deriveFirstName(provided, email) {
  const explicit = (provided ?? '').trim();
  if (explicit) return explicit.charAt(0).toUpperCase() + explicit.slice(1);
  const local = email.split('@')[0] ?? '';
  const chunk = (local.match(/[a-zA-Z]+/) ?? [])[0];
  if (!chunk) return 'there';
  return chunk.charAt(0).toUpperCase() + chunk.slice(1).toLowerCase();
}

app.get('/health', (c) => c.json({ ok: true }));

app.get('/api/count', async (c) => {
  const { count } = await supabase
    .from('waitlist')
    .select('*', { count: 'exact', head: true });
  return c.json({ count: count ?? 0 });
});

app.post('/api/waitlist', async (c) => {
  const body = await c.req.json();
  const email = (body.email ?? '').trim().toLowerCase();
  const ref = body.ref ?? null;

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return c.json({ message: 'Invalid email' }, 400);
  }

  const { data: existing } = await supabase
    .from('waitlist')
    .select('position, ref_code')
    .eq('email', email)
    .single();

  if (existing) {
    return c.json({ position: existing.position, referralCode: existing.ref_code });
  }

  const { count } = await supabase
    .from('waitlist')
    .select('*', { count: 'exact', head: true });

  const position = (count ?? 0) + 1;
  const ref_code = nanoid(6);

  let referred_by = null;
  if (ref) {
    const { data: referrer } = await supabase
      .from('waitlist')
      .select('id')
      .eq('ref_code', ref)
      .single();
    if (referrer) referred_by = ref;
  }

  const { error } = await supabase
    .from('waitlist')
    .insert({ email, position, ref_code, referred_by });

  if (error) return c.json({ message: 'Signup failed' }, 500);

  if (referred_by) {
    await supabase.rpc('bump_position', { code: referred_by });
  }

  const referralLink = `https://rizzly.live/r/${ref_code}`;
  const unsubscribeUrl = `https://rizzly.live/unsubscribe?email=${encodeURIComponent(email)}`;

  // No name is collected at signup — derive a friendly first name from the email,
  // falling back to "there" so the greeting never renders blank.
  const firstName = deriveFirstName(body.firstName, email);
  const spot = position.toLocaleString();

  await resend.emails.send({
    from: 'Ash from Rizzly <hey@rizzly.live>',
    to: email,
    subject: `You're in, ${firstName}. 🐻 (spot #${spot})`,
    html: renderWelcomeEmail({ firstName, spot, referralLink, unsubscribeUrl }),
    text:
      `You're officially in early.\n\n` +
      `Hey ${firstName} — thanks for joining the Rizzly waitlist. ` +
      `Your spot is locked in (#${spot}) and we'll email you the second we open the doors.\n\n` +
      `Want in sooner? Invite 3 friends and jump to the top spot: ${referralLink}\n\n` +
      `Talk soon,\nAsh & the Rizzly team\n\n` +
      `Unsubscribe: ${unsubscribeUrl}`,
    headers: {
      'List-Unsubscribe': `<${unsubscribeUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  });

  return c.json({ position, referralCode: ref_code });
});

serve({ fetch: app.fetch, port: Number(process.env.PORT) });
console.log(`Rizzly API running on :${process.env.PORT}`);
