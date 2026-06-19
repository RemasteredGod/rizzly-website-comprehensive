// ────────────────────────────────────────────────────────────────────
// Rizzly — welcome email template (sent after a waitlist signup)
// NOTE: email clients can't load local images — host the bear PNG on a CDN
// (or your /public dir) and set an absolute URL in LOGO_URL below.
// ────────────────────────────────────────────────────────────────────

const LOGO_URL = "https://rizzly.live/email/rizzly-bear.png"; // ← replace with your hosted PNG

export function renderWelcomeEmail({ firstName, spot, referralLink, unsubscribeUrl }) {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="x-apple-disable-message-reformatting" />
<meta name="color-scheme" content="light only" />
<meta name="supported-color-schemes" content="light only" />
<title>You're on the Rizzly list</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  body { margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
  img { border: 0; line-height: 100%; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
  a { text-decoration: none; }
  .btn:hover { background: #e7a416 !important; }
  @media only screen and (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 24px !important; padding-right: 24px !important; }
    .h1 { font-size: 32px !important; line-height: 38px !important; }
    .spot-num { font-size: 46px !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background-color:#efe6d3;">
  <div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#efe6d3; opacity:0;">
    You're officially in early — here's exactly what happens next. 🐻
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#efe6d3; background-image: linear-gradient(180deg,#f6efdf,#e7dcc4);">
    <tr>
      <td align="center" style="padding:34px 16px 44px;">

        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" style="width:600px; max-width:600px;">
          <tr>
            <td align="center" style="padding-bottom:22px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle; padding-right:10px;">
                    <img src="${LOGO_URL}" width="38" height="38" alt="Rizzly" style="display:block; width:38px; height:38px;" />
                  </td>
                  <td style="vertical-align:middle; font-family:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif; font-weight:800; font-size:24px; letter-spacing:-0.03em; color:#1f1b16;">
                    Rizzly<span style="color:#e7a416;">.</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="background-color:#ffffff; border-radius:24px; box-shadow:0 24px 50px -30px rgba(60,45,15,0.45);">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">

                <tr>
                  <td class="px" style="padding:40px 44px 0;">
                    <span style="display:inline-block; white-space:nowrap; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:12px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#e7a416; background-color:#fff3d6; border-radius:999px; padding:7px 13px;">
                      ⚡ You're on the list
                    </span>
                    <h1 class="h1" style="margin:20px 0 0; font-family:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif; font-weight:800; font-size:40px; line-height:46px; letter-spacing:-0.035em; color:#1f1b16;">
                      You're officially in early.
                    </h1>
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:22px 44px 0; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:16px; line-height:26px; font-weight:500; color:#4a4236;">
                    Hey ${firstName} — thanks for jumping on the Rizzly waitlist. Your spot is
                    locked in, and we'll email you the <strong style="color:#1f1b16;">second</strong>
                    we open the doors. No card, no catch — just you, with the right thing to say.
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:26px 44px 0;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fff8e8; border:1px solid #f1e2bd; border-radius:18px;">
                      <tr>
                        <td align="center" style="padding:22px 20px;">
                          <span style="font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:12px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#a49a86;">
                            Your spot in line
                          </span>
                          <div class="spot-num" style="font-family:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif; font-weight:800; font-size:54px; line-height:58px; color:#e7a416; margin-top:4px;">
                            #${spot}
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:28px 44px 0;">
                    <h2 style="margin:0; font-family:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif; font-weight:800; font-size:21px; letter-spacing:-0.02em; color:#1f1b16;">
                      Want in sooner? ⚡
                    </h2>
                    <p style="margin:8px 0 18px; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:15px; line-height:23px; font-weight:500; color:#4a4236;">
                      Invite 3 friends and jump <strong style="color:#1f1b16;">straight to the top spot</strong>
                      for day-one access. The more who join, the faster you're in.
                    </p>
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center" bgcolor="#ffc233" class="btn" style="background-color:#ffc233; border-radius:14px; box-shadow:0 3px 0 #e7a416;">
                          <a href="${referralLink}" target="_blank" style="display:inline-block; white-space:nowrap; padding:15px 30px; font-family:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif; font-weight:800; font-size:16px; letter-spacing:-0.01em; color:#1f1b16;">
                            Skip the line&nbsp;&rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:28px 44px 0;">
                    <div style="height:1px; background-color:#efe7d6; line-height:1px; font-size:1px;">&nbsp;</div>
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:24px 44px 0;">
                    <span style="font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:12px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#a49a86;">
                      What's waiting on day one
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="px" style="padding:14px 44px 0;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif;">
                      <tr>
                        <td width="34" valign="top" style="font-size:20px; line-height:24px;">⚡</td>
                        <td style="padding-bottom:14px; font-size:15px; line-height:22px; color:#4a4236;"><strong style="color:#1f1b16;">Screenshot → reply.</strong> Paste any convo, get three replies in seconds.</td>
                      </tr>
                      <tr>
                        <td width="34" valign="top" style="font-size:20px; line-height:24px;">🫶</td>
                        <td style="padding-bottom:14px; font-size:15px; line-height:22px; color:#4a4236;"><strong style="color:#1f1b16;">Sounds like you.</strong> Learns your voice — just with the volume up.</td>
                      </tr>
                      <tr>
                        <td width="34" valign="top" style="font-size:20px; line-height:24px;">🧊</td>
                        <td style="font-size:15px; line-height:22px; color:#4a4236;"><strong style="color:#1f1b16;">Never freeze up.</strong> Openers, comebacks, and the save after a dry text.</td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:28px 44px 0; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:16px; line-height:25px; font-weight:500; color:#4a4236;">
                    Talk soon,<br />
                    <strong style="color:#1f1b16;">Ash &amp; the Rizzly team</strong> 🐻
                  </td>
                </tr>

                <tr>
                  <td class="px" style="padding:18px 44px 40px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf6ec; border-radius:14px;">
                      <tr>
                        <td style="padding:15px 18px; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:14px; line-height:21px; font-weight:500; color:#6f6657;">
                          <strong style="color:#1f1b16;">P.S.</strong> Hit reply and tell us your worst
                          left-on-read story. We read every single one. 👀
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:26px 24px 0;" align="center">
              <p style="margin:0; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:12.5px; line-height:20px; font-weight:600; color:#8a7f6c;">
                You're getting this because you joined the Rizzly waitlist.
              </p>
              <p style="margin:10px 0 0; font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif; font-size:12.5px; font-weight:700; color:#8a7f6c;">
                <a href="${unsubscribeUrl}" style="color:#8a7f6c; text-decoration:underline;">Unsubscribe</a>
                &nbsp;·&nbsp;
                <a href="https://rizzly.live" style="color:#8a7f6c; text-decoration:underline;">rizzly.live</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
