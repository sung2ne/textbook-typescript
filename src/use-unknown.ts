
// any 버전 — 위험
function parseResponseAny(data: any) {
  return data.items.length; // 에러 없이 통과
}

// unknown 버전 — 안전
function parseResponseUnknown(data: unknown) {
  // data를 바로 쓸 수 없음 → 타입 검사 강제
  if (
    typeof data === "object" &&
    data !== null &&
    "items" in data &&
    Array.isArray(data.items)
  ) {
    return data.items.length;
  }
  throw new Error("예상치 못한 응답 형식입니다.");
}
