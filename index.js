export class Base64 {
  constructor() {
    this.base64 = this;
    this.Base64 = Base64;
  }

  encode(bin) {
    const bytes = typeof bin === 'string'
      ? new TextEncoder().encode(bin)
      : new Uint8Array(bin);
    return bytes.toBase64();
  }

  decode(str, type) {
    const bytes = Uint8Array.fromBase64(str);
    return type === 'utf-8' ? new TextDecoder('utf-8').decode(bytes) : bytes;
  }
}

export const base64 = new Base64();
export default { Base64, base64 };
