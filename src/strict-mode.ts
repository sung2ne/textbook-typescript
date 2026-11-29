
// noImplicitAny가 없으면 통과, 있으면 에러
function processItems(items) { // 오류: 'items' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
  return items.map((i: any) => i.name);
}

// 올바른 작성
function processItemsSafe(items: Array<{ name: string }>) {
  return items.map((i) => i.name);
}
