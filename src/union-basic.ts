
type StringOrNumber = string | number;

function stringify(value: StringOrNumber): string {
  return String(value);
}

stringify("hello");  // OK
stringify(42);       // OK
stringify(true);     // Error: Argument of type 'boolean' is not assignable

// null 허용 패턴
type Nullable<T> = T | null;
type MaybeString = Nullable<string>;  // string | null

function getUsername(id: number): MaybeString {
  return id === 0 ? null : "Alice";
}
