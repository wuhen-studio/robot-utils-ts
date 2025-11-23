import { generateSignature } from './signature';

describe('generateSignature', () => {
  test('生成正确的签名', () => {
    const secret = 'test-secret';
    const timestamp = 1609459200;
    const signature = generateSignature(secret, timestamp);

    expect(typeof signature).toBe('string');
    expect(signature.length).toBeGreaterThan(0);
  });

  test('相同输入生成相同签名', () => {
    const secret = 'test-secret';
    const timestamp = 1609459200;

    const sig1 = generateSignature(secret, timestamp);
    const sig2 = generateSignature(secret, timestamp);

    expect(sig1).toBe(sig2);
  });

  test('不同时间戳生成不同签名', () => {
    const secret = 'test-secret';

    const sig1 = generateSignature(secret, 1609459200);
    const sig2 = generateSignature(secret, 1609459201);

    expect(sig1).not.toBe(sig2);
  });
});
