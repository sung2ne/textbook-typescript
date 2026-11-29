
export interface Entity {
  id: number;
}

export class Repository<T extends Entity> {
  private items: Map<number, T> = new Map();
  private nextId = 1;

  create(data: Omit<T, "id">): T {
    const id = this.nextId++;
    const item = { ...data, id } as T;
    this.items.set(id, item);
    return item;
  }

  findById(id: number): T | undefined {
    return this.items.get(id);
  }

  findAll(): T[] {
    return Array.from(this.items.values());
  }

  update(id: number, data: Partial<Omit<T, "id">>): T | undefined {
    const existing = this.items.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...data } as T;
    this.items.set(id, updated);
    return updated;
  }

  delete(id: number): boolean {
    return this.items.delete(id);
  }

  count(): number {
    return this.items.size;
  }
}

// 사용
interface User extends Entity {
  name: string;
  email: string;
}

interface Post extends Entity {
  title: string;
  content: string;
  authorId: number;
}

const userRepo = new Repository<User>();
const postRepo = new Repository<Post>();

const alice = userRepo.create({ name: "Alice", email: "alice@example.com" });
const bob = userRepo.create({ name: "Bob", email: "bob@example.com" });

const post = postRepo.create({
  title: "TypeScript 제네릭",
  content: "제네릭은 강력합니다.",
  authorId: alice.id,
});

console.log(userRepo.findById(1)); // { name: "Alice", email: "alice@example.com", id: 1 }
console.log(postRepo.findAll());   // [{ title: "TypeScript 제네릭", content: "제네릭은 강력합니다.", authorId: 1, id: 1 }]
