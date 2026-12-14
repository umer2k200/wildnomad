/**
 * Send the waitlist launch email.
 *
 * Test (one address, the default):
 *   node scripts/send-launch-email.mjs --to umarzeeshan709@gmail.com
 *
 * Everyone on public.waitlist, only when you mean it:
 *   node scripts/send-launch-email.mjs --all --confirm LAUNCH
 *
 * Needs RESEND_API_KEY in the environment, and a From address on a
 * domain you have verified in Resend. Example:
 *   RESEND_API_KEY=re_...
 *   LAUNCH_FROM="Wild Nomad <hello@wildnomad.pk>"
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { launchEmail, LAUNCH_SUBJECT, REPLY_TO } from '../emails/launch-email.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const logoPath = path.join(root, 'emails', 'logo-email.jpg');
const badgePath = path.join(root, 'public', 'badges', 'google-play-badge.png');

const TEST_TO = 'umarzeeshan709@gmail.com';

function arg(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return undefined;
  return process.argv[index + 1];
}

function loadEnvFile(filePath) {
  try {
    const text = readFileSync(filePath, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) continue;
      const key = trimmed.slice(0, trimmed.indexOf('=')).trim();
      let value = trimmed.slice(trimmed.indexOf('=') + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // optional
  }
}

function attachment(filePath, filename) {
  return {
    filename,
    content: readFileSync(filePath).toString('base64'),
    content_id: filename.replace(/\W/g, ''),
  };
}

async function sendOne(resendKey, from, to, name) {
  const logo = attachment(logoPath, 'logo-email.jpg');
  const badge = attachment(badgePath, 'play-badge.png');
  const message = launchEmail({
    logoSrc: 'cid:logo-email.jpg',
    badgeSrc: 'cid:play-badge.png',
    name,
  });

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: REPLY_TO,
      subject: message.subject,
      html: message.html,
      text: message.text,
      attachments: [
        { filename: logo.filename, content: logo.content, content_id: 'logo-email.jpg' },
        { filename: badge.filename, content: badge.content, content_id: 'play-badge.png' },
      ],
    }),
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = body.message || body.error || response.statusText;
    throw new Error(`${to}: ${detail}`);
  }
  return body.id;
}

async function waitlistRows() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error('Missing Supabase URL or SUPABASE_SERVICE_ROLE_KEY.');
  }
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const rows = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await supabase
      .from('waitlist')
      .select('email,name')
      .order('created_at', { ascending: true })
      .range(from, from + page - 1);
    if (error) throw new Error(error.message);
    rows.push(...(data ?? []));
    if (!data || data.length < page) break;
  }
  const seen = new Set();
  return rows.filter((row) => {
    const email = row.email?.trim().toLowerCase();
    if (!email || seen.has(email)) return false;
    seen.add(email);
    return true;
  });
}

async function main() {
  loadEnvFile(path.join(root, '.env.local'));
  loadEnvFile(path.join(root, '.env'));

  const sendAll = process.argv.includes('--all');
  const to = arg('--to');
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.LAUNCH_FROM;

  if (!resendKey || !from) {
    console.error(
      'Set RESEND_API_KEY and LAUNCH_FROM before sending.\n' +
        'LAUNCH_FROM must be an address on a domain verified in Resend, for example:\n' +
        '  Wild Nomad <hello@wildnomad.pk>',
    );
    process.exit(1);
  }

  if (sendAll) {
    if (arg('--confirm') !== 'LAUNCH') {
      console.error('Refusing to email the waitlist. Re-run with --all --confirm LAUNCH');
      process.exit(1);
    }
    const rows = await waitlistRows();
    console.log(`Sending to ${rows.length} addresses.`);
    let sent = 0;
    for (const row of rows) {
      const id = await sendOne(resendKey, from, row.email.trim(), row.name);
      sent += 1;
      console.log(`${sent}/${rows.length} ${row.email} ${id}`);
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    return;
  }

  const target = to || TEST_TO;
  const id = await sendOne(resendKey, from, target, arg('--name'));
  console.log(`Sent test to ${target} (${id}). Subject: ${LAUNCH_SUBJECT}`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
