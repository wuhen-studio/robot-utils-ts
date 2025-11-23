import { createHmac } from 'crypto';

export function generateSignature(secret: string, timestamp: number): string {
  const stringToSign = `${timestamp}\n${secret}`;
  return createHmac('sha256', stringToSign).digest('base64');
}
