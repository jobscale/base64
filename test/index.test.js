import { base64 } from '../index.js';

const logger = console;
const data = {
  string: '@jobscale/base64\n@jobscale/base64',
  encoded: 'QGpvYnNjYWxlL2Jhc2U2NApAam9ic2NhbGUvYmFzZTY0',
};

describe('test base64', () => {
  it('encoded toEqual prompt', async () => {
    const encoded = base64.encode(data.string);
    logger.info({ encoded });
    expect(encoded).toEqual(data.encoded);
  });

  it('decoded toEqual prompt', async () => {
    const decoded = base64.decode(data.encoded, 'utf-8');
    logger.info({ decoded });
    expect(decoded).toEqual(data.string);
  });

  it('encodes and decodes bytes', () => {
    const bytes = new Uint8Array([0x00, 0x80, 0xff]);
    const encoded = base64.encode(bytes);

    expect(encoded).toEqual('AID/');
    expect(base64.decode(encoded)).toEqual(bytes);
  });
});
