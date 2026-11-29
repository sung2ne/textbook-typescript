
function processData(data: any) {
  // TypeScript가 아무것도 검사하지 않음
  return data.user.name.toUpperCase(); // 런타임에 터질 수 있음
}

processData(null);       // 컴파일 통과 → 런타임 에러
processData(42);         // 컴파일 통과 → 런타임 에러
processData({ user: {} }); // 컴파일 통과 → 런타임 에러
