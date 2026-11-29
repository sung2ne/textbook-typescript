
declare module "some-lib" {
  export interface SomeOptions {
    timeout?: number;
    retries?: number;
    onError?: (error: Error) => void;
  }

  export interface SomeResult {
    data: unknown;
    statusCode: number;
    headers: Record<string, string>;
  }

  export function connect(url: string, options?: SomeOptions): Promise<void>;
  export function request(path: string): Promise<SomeResult>;
  export function send(path: string, body: string): Promise<void>;
  export function close(): void;

  const defaultExport: {
    connect: typeof connect;
    request: typeof request;
    close: typeof close;
  };

  export default defaultExport;
}
