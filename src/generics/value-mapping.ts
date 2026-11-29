
// 모든 값을 특정 타입으로 변환
type Stringify<T> = {
  [K in keyof T]: string;
};

// Promise로 감싸기
type Promisify<T> = {
  [K in keyof T]: T[K] extends (...args: infer A) => infer R
    ? (...args: A) => Promise<R>
    : T[K];
};

interface SyncService {
  getUser(id: number): { id: number; name: string };
  listPosts(): { id: number; title: string }[];
  deletePost(id: number): boolean;
}

type AsyncService = Promisify<SyncService>;
// {
//   getUser(id: number): Promise<{ id: number; name: string }>;
//   listPosts(): Promise<{ id: number; title: string }[]>;
//   deletePost(id: number): Promise<boolean>;
// }
