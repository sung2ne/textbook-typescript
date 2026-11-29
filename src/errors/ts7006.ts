
// noImplicitAny: true 환경에서 에러 발생
function handleClick(event) { // 에러
  console.log(event.target);
}

// 해결 방법: 매개변수 타입 명시
function handleClickSafe(event: MouseEvent) {
  console.log(event.target);
}

// 또는 이벤트 타입을 모를 때
function handleClickUnknown(event: Event) {
  if (event.target instanceof HTMLButtonElement) {
    console.log(event.target.textContent);
  }
}
