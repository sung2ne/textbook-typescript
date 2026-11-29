const value: number = 42;   // 예제용 값
const input = document.getElementById("username") as HTMLInputElement;
input.value = "Alice";  // HTMLElement에는 value가 없음 → 단언 필요

// 이중 단언은 거의 항상 잘못된 설계
const x = value as unknown as string;  // 피하세요
