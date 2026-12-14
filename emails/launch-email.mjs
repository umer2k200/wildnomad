/**
 * Launch note for people who joined the website waitlist.
 * One source for the preview file and the message we actually send.
 */

export const LAUNCH_SUBJECT = 'Wild Nomad is on Google Play';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.wildnomad.app';

export const FROM_NAME = 'Wild Nomad';
export const REPLY_TO = 'wildnomadpk@gmail.com';

const PREHEADER =
  'The map, the plan, and the stops for a ride in Pakistan. Download it for Android.';

const FEATURES = [
  [
    'The plan',
    'Set the road the night before you leave. It lays out the days, the fuel, and a place to sleep.',
  ],
  [
    'The stops',
    'Fuel, a mechanic, a dhaba, a guest house, and the alerts along your route.',
  ],
  [
    'The passes',
    'Weather, today’s petrol price, and a pass that closed overnight — before you are on the climb.',
  ],
  [
    'Offline',
    'Save the region. The map, the ride you record, and the emergency numbers stay when the signal dies.',
  ],
  [
    'A stay',
    'Ask the guest house from the stop, before you arrive. They reply on their own phone.',
  ],
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function featureRows() {
  return FEATURES.map(
    ([title, copy], index) => `<tr>
      <td width="22" valign="top" style="padding:14px 0;color:#d9642c;font-size:16px;line-height:22px;font-family:Arial,Helvetica,sans-serif;">&#9679;</td>
      <td valign="top" style="padding:14px 0;${index < FEATURES.length - 1 ? 'border-bottom:1px solid #2c2c2c;' : ''}font-family:Arial,Helvetica,sans-serif;">
        <div style="font-size:15px;line-height:1.3;font-weight:700;color:#f2efea;">${title}</div>
        <div style="margin-top:4px;font-size:14px;line-height:1.55;color:#a8a29b;">${copy}</div>
      </td>
    </tr>`,
  ).join('');
}

export function launchEmail({ logoSrc, badgeSrc, name } = {}) {
  const safeName = typeof name === 'string' ? name.trim() : '';
  const greeting = safeName
    ? `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#f2efea;">Hi ${escapeHtml(safeName.split(/\s+/)[0])},</p>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>${LAUNCH_SUBJECT}</title>
</head>
<body style="margin:0;padding:0;background:#0c0c0c;color:#f2efea;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;color:#0c0c0c;">
    ${PREHEADER}
    &#847;&zwnj;&#847;&zwnj;&#847;&zwnj;&#847;&zwnj;&#847;&zwnj;&#847;&zwnj;&#847;&zwnj;&#847;&zwnj;
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0c0c0c" style="background:#0c0c0c;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" bgcolor="#141414" style="width:600px;max-width:600px;background:#141414;border:1px solid #2a2a2a;">
          <tr>
            <td height="4" bgcolor="#d9642c" style="background:#d9642c;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td align="center" style="padding:36px 32px 8px;font-family:Arial,Helvetica,sans-serif;">
              <img src="${logoSrc}" width="104" height="104" alt="Wild Nomad" style="display:block;width:104px;height:104px;border:0;border-radius:52px;outline:none;text-decoration:none;">
              <div style="margin-top:18px;font-size:13px;line-height:1;letter-spacing:3px;font-weight:700;color:#f2efea;">WILD NOMAD</div>
              <div style="margin-top:8px;font-size:11px;line-height:1;letter-spacing:2.5px;font-weight:700;color:#d9642c;">RIDE PAKISTAN</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 0;font-family:Arial,Helvetica,sans-serif;">
              <h1 style="margin:0;font-size:32px;line-height:1.1;font-weight:800;letter-spacing:-0.4px;color:#f2efea;">It's on Google Play.</h1>
              <p style="margin:14px 0 0;font-size:16px;line-height:1.55;color:#a8a29b;">You left your email so we would write when Wild Nomad was ready. The Android app is live.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 32px 0;font-family:Arial,Helvetica,sans-serif;">
              ${greeting}
              <p style="margin:0;font-size:16px;line-height:1.6;color:#f2efea;">Wild Nomad is the map and the plan for a ride in Pakistan, on a bike or in a car. One app for the road you are actually taking.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#1c1c1c" style="background:#1c1c1c;border:1px solid #2a2a2a;">
                <tr>
                  <td style="padding:4px 18px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      ${featureRows()}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:28px 32px 8px;font-family:Arial,Helvetica,sans-serif;">
              <a href="${PLAY_STORE_URL}" style="text-decoration:none;">
                <img src="${badgeSrc}" width="190" height="73" alt="Get it on Google Play" style="display:block;width:190px;height:73px;border:0;outline:none;">
              </a>
              <p style="margin:14px 0 0;font-size:13px;line-height:1.5;color:#a8a29b;">Android. Open this email on your phone and tap the badge.</p>
              <p style="margin:8px 0 0;font-size:13px;line-height:1.5;">
                <a href="${PLAY_STORE_URL}" style="color:#d9642c;text-decoration:underline;">Open Wild Nomad on Google Play</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 28px;font-family:Arial,Helvetica,sans-serif;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #2a2a2a;">
                <tr>
                  <td style="padding-top:18px;font-size:12px;line-height:1.6;color:#6f6a64;">
                    You received this because you joined the list on
                    <a href="https://wildnomad.vercel.app" style="color:#a8a29b;text-decoration:underline;">our website</a>.
                    This is the note you asked for.
                    <br><br>
                    Wild Nomad &middot; Ride Pakistan<br>
                    <a href="mailto:wildnomadpk@gmail.com" style="color:#a8a29b;text-decoration:underline;">wildnomadpk@gmail.com</a>
                    &nbsp;&middot;&nbsp;
                    <a href="https://www.instagram.com/thewildnomad.pk" style="color:#a8a29b;text-decoration:underline;">@thewildnomad.pk</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const greetingText = safeName ? `Hi ${safeName.split(/\s+/)[0]},\n\n` : '';
  const text = `${PREHEADER}

It's on Google Play.

You left your email so we would write when Wild Nomad was ready. The Android app is live.

${greetingText}Wild Nomad is the map and the plan for a ride in Pakistan, on a bike or in a car. One app for the road you are actually taking.

${FEATURES.map(([title, copy]) => `${title}\n${copy}`).join('\n\n')}

Get it on Google Play:
${PLAY_STORE_URL}

Android. Open this email on your phone and tap the link.

You received this because you joined the list on our website. This is the note you asked for.

Wild Nomad · Ride Pakistan
wildnomadpk@gmail.com
https://www.instagram.com/thewildnomad.pk
`;

  return { subject: LAUNCH_SUBJECT, html, text };
}
