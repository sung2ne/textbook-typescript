
// 특정 키만 Required로 만들기
type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// 특정 키만 Partial로 만들기
type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// 중첩 객체도 Partial로 만들기
// 주의: Date나 메서드가 든 타입에는 그대로 쓰지 않습니다. 그 속성이 {}로 바뀌어 호출할 수 없게 됩니다.
// 아래 DeepReadonly도 같습니다.
type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;

// 중첩 객체도 Readonly로 만들기
type DeepReadonly<T> = T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

// 사용 예시
interface Article {
  id: number;
  title: string;
  content: string;
  author: {
    id: number;
    name: string;
  };
  tags: string[];
}

// id와 tags는 optional, 나머지(title, content, author)는 필수
type CreateArticle = OptionalFields<Article, "id" | "tags">;

// 중첩도 모두 수정 불가
type FrozenArticle = DeepReadonly<Article>;

declare const frozen: FrozenArticle;
// frozen.author.name = "new"; // 오류 — readonly
