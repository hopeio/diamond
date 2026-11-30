export const compatiblecrypto: typeof globalThis.crypto;
export function encrypt(data: string, key: string, iv: string): Promise<string>;
export function decrypt(encryptedBase64: string, key: string, iv: string): Promise<string>;
