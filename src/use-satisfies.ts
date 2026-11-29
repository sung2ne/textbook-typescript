
type ColorMap = Record<string, string | [number, number, number]>;

// as 단언 — 속성별 타입 정보 손실
const paletteAs = {
  primary: "#3B82F6",
  secondary: [59, 130, 246],
} as ColorMap;
// paletteAs.primary는 string | [number, number, number]

// satisfies — 타입 검사 + 속성별 타입 유지
const palette = {
  primary: "#3B82F6",
  secondary: [59, 130, 246],
} satisfies ColorMap;

// palette.primary는 string
// palette.secondary는 [number, number, number] (튜플로 유추되어 배열 메서드 사용 가능)
palette.secondary.map((v) => v * 2); // 정상 동작
