
function formatId(id: string | number): string {
  // id.toFixed()  // Error — string에는 toFixed가 없음
  // id.toUpperCase()  // Error — number에는 없음

  // typeof로 좁히기
  if (typeof id === "string") {
    return id.toUpperCase();  // OK — string 확정
  }
  return id.toFixed(0);       // OK — number 확정
}
