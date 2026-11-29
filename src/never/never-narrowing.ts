
type Color = "red" | "green" | "blue";

function describeColor(color: Color): string {
  if (color === "red") return "빨강";
  if (color === "green") return "초록";
  if (color === "blue") return "파랑";

  // 여기에 도달하면 color의 타입은 never
  // 실제로는 도달할 수 없음
  const _exhaustive: never = color;
  return _exhaustive;
}
