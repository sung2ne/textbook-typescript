
interface Config {
  readonly host: string;
  readonly port: number;
  timeout: number;  // 이건 변경 가능
}

const config: Config = {
  host: "localhost",
  port: 3000,
  timeout: 5000,
};

config.timeout = 10000;  // OK
config.host = "remote";  // Error: Cannot assign to 'host' because it is a read-only property
