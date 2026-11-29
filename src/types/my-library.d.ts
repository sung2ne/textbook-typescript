
declare module "my-library" {
  export interface Options {
    timeout: number;
    retries: number;
  }

  export function connect(url: string, options?: Options): Promise<void>;
  export function disconnect(): void;

  export class Client {
    constructor(url: string);
    send(data: string): Promise<void>;
    close(): void;
  }

  export default Client;
}
