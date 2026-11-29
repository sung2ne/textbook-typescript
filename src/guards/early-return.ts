
function processString(value: string | null): string {
  if (value === null) {
    return "기본값";
  }
  // 여기서 value는 반드시 string — null은 이미 처리됨
  return value.trim();
}
