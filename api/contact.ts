import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sendContactEmail, validateContactPayload } from './lib/sendContactEmail';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const payload = validateContactPayload(req.body);
  if ('error' in payload) {
    return res.status(400).json({ error: payload.error });
  }

  try {
    await sendContactEmail(payload);
    return res.status(200).json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to send email';
    return res.status(500).json({ error: message });
  }
}
