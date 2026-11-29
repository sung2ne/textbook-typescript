
function getLength(value: string | null | undefined): number {
  if (value == null) {
    // == null은 null과 undefined 모두 잡습니다
    return 0;
  }
  // 여기서 value는 string
  return value.length;
}
