
// eslint-disable-next-line @typescript-eslint/no-require-imports
const rawLib = require("some-lib");

export interface ConnectionOptions {
  timeout: number;
  retries: number;
}

export async function connect(url: string, options: ConnectionOptions): Promise<void> {
  await rawLib.connect(url, options);
}

export async function sendData(path: string, data: Record<string, unknown>): Promise<void> {
  await rawLib.send(path, JSON.stringify(data));
}
