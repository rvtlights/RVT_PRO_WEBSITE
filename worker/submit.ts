/**
 * Form handler for every lead-capture form.
 *
 * Replaces the third-party FormSubmit endpoint. Does two things per
 * submission:
 *   1. emails the lead to the business (the critical path)
 *   2. emails an acknowledgement to the customer (best effort)
 *
 * Mail goes out through Resend. A failure to notify the business is a
 * hard error so the visitor knows to phone instead; a failure to send
 * the acknowledgement is logged and swallowed, because the lead itself
 * already landed safely.
 *
 * Plain form POST in, 303 redirect out, so the forms keep working with
 * no client-side JavaScript.
 */

export interface Env {
  /** Static assets binding, declared in wrangler.jsonc. */
  ASSETS: Fetcher;
  /** Resend API key. Set as a secret on the Worker. */
  RESEND_API_KEY: string;
  /** Where leads are delivered. Defaults to the business inbox. */
  NOTIFY_TO?: string;
  /** Verified Resend sender. Must be on a domain verified in Resend. */
  MAIL_FROM?: string;
}

const DEFAULT_NOTIFY_TO = 'info@rvtlights.com';
// Sends from the website domain, not rvtlights.com: that domain carries
// the live Microsoft 365 mailboxes and we don't want Resend's DNS records
// anywhere near it. Replies still go to info@rvtlights.com via reply_to.
const DEFAULT_MAIL_FROM = 'RVT Lights Pro <noreply@rvtlightspro.com>';
const REPLY_TO = 'info@rvtlights.com';
const PHONE = '(240) 875-0448';

/** Max photo size accepted, matching the copy on the quote form. */
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

type FormType = 'quote' | 'register' | 'contact';

interface FormConfig {
  /** Subject of the lead notification sent to the business. */
  notifySubject: string;
  /** Subject of the acknowledgement sent to the customer. */
  replySubject: string;
  /** Opening line of the acknowledgement. */
  replyIntro: string;
  /** "What happens next" steps in the acknowledgement. */
  replySteps: string[];
}

const FORMS: Record<FormType, FormConfig> = {
  quote: {
    notifySubject: 'New free quote request',
    replySubject: 'Thanks for your quote request — RVT Lights Pro',
    replyIntro:
      "Thanks for considering us for your holiday decoration needs! We'll be reaching out to you soon to introduce ourselves, capture your design ideas, and walk you through the process.",
    replySteps: [
      "We'll call or email to say hello and hear what you have in mind.",
      "We'll schedule a free site visit to measure your property and design a display built around your home.",
      "You'll get your price on the spot — no pressure and no obligation to book.",
    ],
  },
  register: {
    notifySubject: 'New 2027 early access registration',
    replySubject: "You're on the 2027 early access list — RVT Lights Pro",
    replyIntro:
      "Thanks for considering us for your holiday decoration needs! You're on our 2027 early access list, and we'll be reaching out to introduce ourselves, capture your design ideas, and walk you through the process.",
    replySteps: [
      "You have priority booking before we open 2027 scheduling to the public.",
      "Your pricing is locked in at 2026 rates as a returning client.",
      "We'll contact you in late summer 2027 to confirm your install date.",
    ],
  },
  contact: {
    notifySubject: 'New contact message',
    replySubject: 'Thanks for reaching out — RVT Lights Pro',
    replyIntro:
      "Thanks for considering us for your holiday decoration needs! We've received your message and will be reaching out soon to introduce ourselves, capture your design ideas, and walk you through the process.",
    replySteps: [
      "We'll reply within 1–2 business days.",
      "If you'd like a price, we can schedule a free site visit to design your display.",
      `Need us sooner? Call ${PHONE} any weekday.`,
    ],
  },
};

/** Fields handled specially or not worth repeating in the email body. */
const SKIP_FIELDS = new Set(['_form', '_honey', 'photo']);

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
}

function isFormType(value: string): value is FormType {
  return value === 'quote' || value === 'register' || value === 'contact';
}

/** Chunked so a multi-megabyte photo doesn't blow the call stack. */
function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const CHUNK = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

interface ResendAttachment {
  filename: string;
  content: string;
}

interface ResendPayload {
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
  reply_to?: string;
  attachments?: ResendAttachment[];
}

async function sendEmail(apiKey: string, payload: ResendPayload): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`resend ${res.status}: ${await res.text()}`);
  }
}

/** Lead notification: every submitted field, as a simple table. */
function buildNotification(entries: [string, string][], formType: FormType): {
  html: string;
  text: string;
} {
  const rows = entries
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 14px;border-bottom:1px solid #e5e7eb;font-weight:600;white-space:nowrap;vertical-align:top">${escapeHtml(
          k,
        )}</td><td style="padding:8px 14px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(
          v,
        )}</td></tr>`,
    )
    .join('');

  const html = `<!doctype html><html><body style="margin:0;background:#f4f5f7;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827">
<div style="max-width:640px;margin:0 auto;padding:24px">
  <h1 style="font-size:18px;margin:0 0 16px">${escapeHtml(FORMS[formType].notifySubject)}</h1>
  <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e5e7eb;border-radius:8px;font-size:14px">${rows}</table>
</div></body></html>`;

  const text = entries.map(([k, v]) => `${k}: ${v}`).join('\n');
  return { html, text };
}

/** Customer acknowledgement, lightly branded. */
function buildAutoReply(firstName: string, formType: FormType): { html: string; text: string } {
  const cfg = FORMS[formType];
  const greeting = firstName ? `Hi ${firstName},` : 'Hi there,';

  const steps = cfg.replySteps
    .map(
      (s) =>
        `<li style="margin:0 0 10px;padding-left:4px">${escapeHtml(s)}</li>`,
    )
    .join('');

  const html = `<!doctype html><html><body style="margin:0;background:#f4f5f7;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827">
<div style="max-width:560px;margin:0 auto;padding:24px">
  <div style="background:#0C1A38;border-radius:12px 12px 0 0;padding:22px 28px">
    <div style="color:#D4A017;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:700">RVT Lights Pro</div>
    <div style="color:#E8EDF5;font-size:13px;margin-top:4px">Professional holiday lighting · Central Maryland</div>
  </div>
  <div style="background:#fff;border:1px solid #e5e7eb;border-top:0;border-radius:0 0 12px 12px;padding:28px">
    <p style="margin:0 0 16px;font-size:16px">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 22px;font-size:15px;line-height:1.65">${escapeHtml(cfg.replyIntro)}</p>
    <p style="margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6b7280">What happens next</p>
    <ol style="margin:0 0 24px;padding-left:20px;font-size:15px;line-height:1.6">${steps}</ol>
    <p style="margin:0 0 6px;font-size:15px">In the meantime, reach us any time:</p>
    <p style="margin:0 0 24px;font-size:15px">
      <a href="tel:12408750448" style="color:#9a7510;font-weight:600;text-decoration:none">${PHONE}</a>
      &nbsp;·&nbsp;
      <a href="mailto:${REPLY_TO}" style="color:#9a7510;font-weight:600;text-decoration:none">${REPLY_TO}</a>
    </p>
    <p style="margin:0;font-size:15px">— The RVT Lights Pro Team</p>
  </div>
  <p style="margin:16px 0 0;text-align:center;font-size:12px;color:#6b7280">
    You received this because you contacted RVT Lights Pro. No reply needed — we'll be in touch.
  </p>
</div></body></html>`;

  const text = [
    greeting,
    '',
    cfg.replyIntro,
    '',
    'WHAT HAPPENS NEXT',
    ...cfg.replySteps.map((s, i) => `${i + 1}. ${s}`),
    '',
    `Reach us any time: ${PHONE} / ${REPLY_TO}`,
    '',
    '— The RVT Lights Pro Team',
    'Professional holiday lighting · Central Maryland',
  ].join('\n');

  return { html, text };
}

/**
 * Redirect back to the thank-you page.
 *
 * `code` names the stage that failed. It is deliberately coarse and
 * carries no submitted data or secrets — it exists so a failure can be
 * diagnosed from the resulting URL alone, without digging through logs.
 */
function redirectTo(
  request: Request,
  path: string,
  code?: 'parse' | 'email' | 'config' | 'send',
): Response {
  const url = new URL(path, request.url);
  if (code) url.searchParams.set('code', code);
  return Response.redirect(url.toString(), 303);
}

export async function handleSubmit(request: Request, env: Env): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch (err) {
    console.error('submit: could not parse form body', err);
    return redirectTo(request, '/thank-you?error=1', 'parse');
  }

  // Honeypot: bots fill hidden fields. Accept silently so they don't retry.
  if (String(form.get('_honey') ?? '').trim() !== '') {
    return redirectTo(request, '/thank-you');
  }

  const rawType = String(form.get('_form') ?? 'contact');
  const formType: FormType = isFormType(rawType) ? rawType : 'contact';

  const entries: [string, string][] = [];
  let photo: File | null = null;

  for (const [key, value] of form.entries()) {
    if (value instanceof File) {
      if (key === 'photo' && value.size > 0) photo = value;
      continue;
    }
    if (SKIP_FIELDS.has(key)) continue;
    const trimmed = value.trim();
    if (trimmed !== '') entries.push([key, trimmed]);
  }

  const get = (name: string) => entries.find(([k]) => k === name)?.[1] ?? '';
  const email = get('Email');
  const firstName = get('First Name');

  // Minimal server-side validation; the browser already enforces required
  // fields, but a direct POST bypasses that entirely.
  if (!email.includes('@')) {
    console.error('submit: missing or invalid Email field', {
      fields: entries.map(([k]) => k),
    });
    return redirectTo(request, '/thank-you?error=1', 'email');
  }

  if (!env.RESEND_API_KEY) {
    console.error('submit: RESEND_API_KEY is not configured');
    return redirectTo(request, '/thank-you?error=1', 'config');
  }

  const from = env.MAIL_FROM || DEFAULT_MAIL_FROM;
  const notifyTo = env.NOTIFY_TO || DEFAULT_NOTIFY_TO;

  const attachments: ResendAttachment[] = [];
  if (photo) {
    if (photo.size > MAX_ATTACHMENT_BYTES) {
      entries.push(['Photo', `omitted — ${(photo.size / 1024 / 1024).toFixed(1)} MB exceeds the 5 MB limit`]);
    } else {
      attachments.push({
        filename: photo.name || 'photo',
        content: toBase64(await photo.arrayBuffer()),
      });
    }
  }

  const notification = buildNotification(entries, formType);
  const name = [firstName, get('Last Name')].filter(Boolean).join(' ');

  // The business notification is the critical path — surface a failure.
  try {
    await sendEmail(env.RESEND_API_KEY, {
      from,
      to: [notifyTo],
      subject: `${FORMS[formType].notifySubject}${name ? ` — ${name}` : ''}`,
      html: notification.html,
      text: notification.text,
      reply_to: email,
      ...(attachments.length ? { attachments } : {}),
    });
  } catch (err) {
    console.error('submit: lead notification failed', err);
    return redirectTo(request, '/thank-you?error=1', 'send');
  }

  // The acknowledgement is a nicety; never fail the submission over it.
  try {
    const reply = buildAutoReply(firstName, formType);
    await sendEmail(env.RESEND_API_KEY, {
      from,
      to: [email],
      subject: FORMS[formType].replySubject,
      html: reply.html,
      text: reply.text,
      reply_to: REPLY_TO,
    });
  } catch (err) {
    console.error('submit: auto-reply failed', err);
  }

  return redirectTo(request, '/thank-you');
}
