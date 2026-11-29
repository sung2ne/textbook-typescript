
interface Cat {
  meow(): void;
  purr(): void;
}

interface Dog {
  bark(): void;
  fetch(): void;
}

type Animal = Cat | Dog;

// 반환 타입이 "animal is Cat" — 타입 서술어
function isCat(animal: Animal): animal is Cat {
  return "meow" in animal;
}

function makeSound(animal: Animal): void {
  if (isCat(animal)) {
    // 이 블록에서 animal은 Cat
    animal.meow();
  } else {
    // 이 블록에서 animal은 Dog
    animal.bark();
  }
}
