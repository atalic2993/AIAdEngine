/**
 * Shared shell and blocks for the demo / setup call emails.
 *
 * Plain English: every email is the same envelope (logo, white card, footer)
 * with different blocks dropped inside it. Keeping the envelope here means a
 * change to the footer, the support address or the legal line happens once
 * instead of twelve times.
 *
 * Table markup and inline styles are deliberate. Outlook and Gmail ignore most
 * modern CSS, so email has to be built the way web pages were built in 2005.
 */

export const BRAND = {
  site: "https://aiadengine.co.za",
  support: "support@aiadengine.co.za",
  book: "https://aiadengine.co.za/book-a-demo",
  pricing: "https://aiadengine.co.za/#pricing",
  logo: "https://aiadengine.co.za/logo-mark-128.png",
};

const SANS = "Arial,Helvetica,sans-serif";
const MONO = "'Courier New',Courier,monospace";

const INK = "#0b1220";
const BODY = "#43526b";
const MUTED = "#64748b";
const FAINT = "#6b7789";
const BLUE = "#0d6ce0";
const BLUE_TEXT = "#0f6fd1";
const PANEL = "#f4f7fb";
const LINE = "#dbe3ee";
const LINE_BLUE = "#bcd8f7";

/** Small caps label above a heading. */
export const eyebrow = (text) => `
        <p style="margin:0 0 14px; font-family:${MONO}; font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:${BLUE_TEXT};">
          ${text}
        </p>`;

export const h1 = (text) => `
        <h1 style="margin:0 0 16px; font-family:${SANS}; font-size:32px; line-height:38px; font-weight:bold; color:${INK};" class="sm-text-28">
          ${text}
        </h1>`;

export const h2 = (text) => `
        <p style="margin:32px 0 18px; font-family:${SANS}; font-size:13px; font-weight:bold; letter-spacing:0.1em; text-transform:uppercase; color:${INK};">
          ${text}
        </p>`;

export const p = (text, gap = 24, size = 16, top = 0) => `
        <p style="margin:${top}px 0 ${gap}px; font-family:${SANS}; font-size:${size}px; line-height:26px; color:${BODY};">
          ${text}
        </p>`;

export const small = (text, gap = 0) => `
        <p style="margin:0 0 ${gap}px; font-family:${SANS}; font-size:13px; line-height:20px; color:${MUTED};">
          ${text}
        </p>`;

/** Small print that sits directly under a button. */
export const note = (text) => `
        <p style="margin:14px 0 0; font-family:${SANS}; font-size:13px; line-height:20px; color:${MUTED};">
          ${text}
        </p>`;

/** The blue-edged box that carries the appointment time. */
export const apptCard = (label, note) => `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PANEL}" style="background-color:${PANEL}; border:1px solid ${LINE_BLUE}; border-radius:14px;">
          <tr>
            <td style="padding:20px 22px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${MONO}; font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:${MUTED}; padding-bottom:6px;">${label}</td>
                </tr>
                <tr>
                  <td style="font-family:${SANS}; font-size:20px; font-weight:bold; color:${INK}; line-height:28px; padding-bottom:10px;">
                    {{appointment.start_time}}
                  </td>
                </tr>
                <tr>
                  <td style="font-family:${SANS}; font-size:13px; line-height:20px; color:${MUTED};">
                    ${note}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>`;

/** Numbered agenda rows. */
export const steps = (items) => `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${items
  .map((item, index) => {
    const pad = index === items.length - 1 ? "0" : "0 0 18px";
    return `          <tr>
            <td width="34" valign="top" style="font-family:${SANS}; font-size:18px; font-weight:bold; color:${BLUE}; padding:${pad};">${String(index + 1).padStart(2, "0")}</td>
            <td valign="top" style="padding:${pad};">
              <p style="margin:0 0 4px; font-family:${SANS}; font-size:15px; font-weight:bold; color:${INK};">${item.title}</p>
              <p style="margin:0; font-family:${SANS}; font-size:14px; line-height:22px; color:${BODY};">
                ${item.body}
              </p>
            </td>
          </tr>`;
  })
  .join("\n")}
        </table>`;

/** Tick list. The tick is a character, not an image, so it survives blocked images. */
export const checklist = (items) => `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${items
  .map((item, index) => {
    const pad = index === items.length - 1 ? "0" : "0 0 14px";
    const title = typeof item === "string" ? item : item.title;
    const note = typeof item === "string" ? "" : item.note;
    const noteRow = note
      ? `
              <p style="margin:3px 0 0; font-family:${SANS}; font-size:14px; line-height:22px; color:${BODY};">${note}</p>`
      : "";
    return `          <tr>
            <td width="26" valign="top" style="font-family:${SANS}; font-size:16px; font-weight:bold; color:${BLUE}; line-height:23px; padding:${pad};">&#10003;</td>
            <td valign="top" style="padding:${pad};">
              <p style="margin:0; font-family:${SANS}; font-size:15px; line-height:23px; color:${INK};"><strong>${title}</strong></p>${noteRow}
            </td>
          </tr>`;
  })
  .join("\n")}
        </table>`;

/**
 * Same shape as the checklist, with a dot instead of a tick. For lists that are
 * questions or options, where a tick would be claiming something is done.
 */
export const points = (items) => checklist(items).replace(/&#10003;/g, "&#8226;");

export const cta = (href, label, top = 30) => `
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:${top}px 0 0;">
          <tr>
            <td align="center" bgcolor="${BLUE}" style="border-radius:12px;">
              <a href="${href}"
                 style="display:inline-block; padding:15px 28px; font-family:${SANS}; font-size:15px; font-weight:bold; color:#ffffff; text-decoration:none; border-radius:12px;">
                ${label}
              </a>
            </td>
          </tr>
        </table>`;

/** Grey box under the main card, for asides like "something came up". */
export const panel = (html) => `
    <tr><td style="height:16px; line-height:16px; font-size:16px;">&nbsp;</td></tr>

    <tr>
      <td bgcolor="${PANEL}" style="background-color:${PANEL}; border:1px solid ${LINE}; border-radius:14px; padding:20px 24px;" class="sm-px-24">
${html}
      </td>
    </tr>`;

export const panelText = (strong, rest) => `        <p style="margin:0 0 8px; font-family:${SANS}; font-size:14px; line-height:22px; color:${BODY};">
          <strong style="color:${INK};">${strong}</strong> ${rest}
        </p>`;

export const panelNote = (text) => `        <p style="margin:0; font-family:${SANS}; font-size:13px; line-height:20px; color:${MUTED};">
          ${text}
        </p>`;

/**
 * Renders one email.
 *
 * `audience` decides the line that explains why the email arrived, which is the
 * part POPIA and every spam filter care about.
 */
export function render({ title, preheader, eyebrowText, body, panels = "", closing, audience }) {
  const why =
    audience === "customer"
      ? "You are receiving this because you booked a call on your AI Ad Engine subscription."
      : "You are receiving this because you booked a demo with AI Ad Engine.";

  return `<!doctype html>
<html lang="en-ZA" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${title}</title>
<!--[if mso]>
<xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>
<![endif]-->
<style>
  :root { color-scheme: light; supported-color-schemes: light; }
  @media only screen and (max-width: 620px) {
    .sm-w-full { width: 100% !important; }
    .sm-px-24 { padding-left: 24px !important; padding-right: 24px !important; }
    .sm-py-32 { padding-top: 32px !important; padding-bottom: 32px !important; }
    .sm-block { display: block !important; width: 100% !important; }
    .sm-text-28 { font-size: 28px !important; line-height: 34px !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; width:100%; background-color:#eef2f7;">

<!-- Preview text. Sits next to the subject line in the inbox, then hides. -->
<div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#eef2f7;">
  ${preheader}
  &#8199;&#65279;&#847; &#8199;&#65279;&#847; &#8199;&#65279;&#847; &#8199;&#65279;&#847; &#8199;&#65279;&#847; &#8199;&#65279;&#847; &#8199;&#65279;&#847; &#8199;&#65279;&#847;
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef2f7" style="background-color:#eef2f7;">
<tr>
<td align="center" style="padding:24px 12px;">

  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="sm-w-full" style="width:600px; max-width:600px;">

    <!-- Logo -->
    <tr>
      <td align="left" style="padding:8px 32px 24px;" class="sm-px-24">
        <a href="${BRAND.site}" style="text-decoration:none;">
          <img src="${BRAND.logo}" width="40" height="40" alt="AI Ad Engine" style="display:inline-block; vertical-align:middle; border:0; border-radius:9px;">
          <span style="display:inline-block; vertical-align:middle; padding-left:10px; font-family:${SANS}; font-size:16px; font-weight:bold; letter-spacing:0.02em; color:${INK};">AI AD ENGINE</span>
        </a>
      </td>
    </tr>

    <!-- Card -->
    <tr>
      <td bgcolor="#ffffff" style="background-color:#ffffff; border:1px solid ${LINE}; border-radius:18px; padding:40px 32px;" class="sm-px-24 sm-py-32">
${eyebrow(eyebrowText)}
${body}
      </td>
    </tr>
${panels}

    <!-- Footer -->
    <tr>
      <td style="padding:28px 32px 8px;" class="sm-px-24">
        <p style="margin:0 0 14px; font-family:${SANS}; font-size:14px; line-height:22px; color:${BODY};">
          ${closing}
          <a href="mailto:${BRAND.support}" style="color:${BLUE_TEXT};">${BRAND.support}</a>.
          A real person answers.
        </p>
        <p style="margin:0 0 14px; font-family:${SANS}; font-size:12px; line-height:20px; color:${MUTED};">
          <a href="${BRAND.site}" style="color:${MUTED};">aiadengine.co.za</a> &nbsp;&middot;&nbsp;
          <a href="${BRAND.site}/terms" style="color:${MUTED};">Terms</a> &nbsp;&middot;&nbsp;
          <a href="${BRAND.site}/privacy" style="color:${MUTED};">Privacy</a> &nbsp;&middot;&nbsp;
          <a href="${BRAND.site}/contact" style="color:${MUTED};">Contact</a>
        </p>
        <p style="margin:0 0 10px; font-family:${SANS}; font-size:11px; line-height:18px; color:${FAINT};">
          Individual results vary. Past performance and customer case studies do not guarantee
          future results.<br>
          ${why}
        </p>

        <!-- The postal address and the unsubscribe link are added by GoHighLevel when
             the compliance footer is switched on. Nothing is hard-coded here, so the
             two cannot end up on the page twice. The page background is deliberately
             light because GHL renders that footer in dark text. -->
        <p style="margin:0; font-family:${SANS}; font-size:11px; line-height:18px; color:${FAINT};">
          AI Ad Engine, South Africa.
        </p>
      </td>
    </tr>

  </table>

</td>
</tr>
</table>

</body>
</html>
`;
}
