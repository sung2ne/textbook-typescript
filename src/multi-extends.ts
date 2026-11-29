
interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

interface SoftDeletable {
  deletedAt: Date | null;
}

// 여러 인터페이스를 동시에 확장
interface Post extends Timestamped, SoftDeletable {
  id: number;
  title: string;
  content: string;
}
