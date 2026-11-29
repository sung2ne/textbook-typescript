let title = "TypeScript Guide";   // string으로 추론
let count = 0;                     // number로 추론
let enabled = false;               // boolean으로 추론

// 이후 다른 타입 대입은 에러
count = "five";  // Error: Type 'string' is not assignable to type 'number'
