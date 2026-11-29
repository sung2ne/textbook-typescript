
class Database {
  connection: { query: (sql: string) => Promise<unknown[]> } | null = null;

  async connect(): Promise<void> {
    // 실제 연결 로직...
    this.connection = {
      query: async (sql) => [],
    };
  }

  private assertConnected(): asserts this is this & {
    connection: NonNullable<Database["connection"]>;
  } {
    if (!this.connection) {
      throw new Error("데이터베이스에 연결되지 않았습니다");
    }
  }

  async query(sql: string): Promise<unknown[]> {
    this.assertConnected();
    // assertConnected 이후 this.connection은 null이 아님
    return this.connection.query(sql);
  }
}
