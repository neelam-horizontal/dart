import { Transform, TransformCallback, TransformOptions } from 'stream';

/**
 * Class to transform a stream to lowercase
 */
export class TransformLowerCase extends Transform {
  constructor(options?: TransformOptions) {
    super(options);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _transform(chunk: any, _encoding: BufferEncoding, callback: TransformCallback) {
    const lowerChunk = chunk.toString().toLocaleLowerCase();
    this.push(lowerChunk);
    callback();
  }
}
