
interface Printable {
  print(): void;
}

interface Serializable {
  serialize(): string;
}

// T가 Printable과 Serializable을 모두 구현해야 함
function processItem<T extends Printable & Serializable>(item: T): string {
  item.print();
  return item.serialize();
}

class Document implements Printable, Serializable {
  constructor(
    private title: string,
    private content: string
  ) {}

  print(): void {
    console.log(`[${this.title}] ${this.content}`);
  }

  serialize(): string {
    return JSON.stringify({ title: this.title, content: this.content });
  }
}

const doc = new Document("TypeScript 가이드", "제네릭을 배워봅시다");
console.log(processItem(doc));
