
// 이 파일은 직접 import하면 안 됨 (index.ts를 통해서만)
export class OrderRepository {
  private db: unknown;

  async findById(id: number) {
    // 내부 구현
  }

  async save(order: unknown) {
    // 내부 구현
  }
}
