
// string이면 never, 아니면 T를 반환 — string을 걸러내는 타입
type NonString<T> = T extends string ? never : T;

type A = NonString<string | number | boolean>;
// A = number | boolean  (string은 never로 대체되어 사라짐)

// 두 타입이 겹치지 않게 강제하는 유틸리티 (매핑 타입 [K in keyof U]는 PART 04 Ch 05에서 설명)
type Exclusive<T, U> = T & { [K in keyof U]?: never };

interface HasName {
  name: string;
}

interface HasEmail {
  email: string;
}

// name만 있거나 email만 있어야 함 — 둘 다 있으면 오류
type NameOnly = Exclusive<HasName, HasEmail>;
type EmailOnly = Exclusive<HasEmail, HasName>;
