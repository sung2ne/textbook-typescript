const numbers = [1, 2, 3];

// map 콜백의 n은 number로 자동 추론
const doubled = numbers.map(n => n * 2);

// 이벤트 핸들러도 컨텍스트에서 타입 결정
document.addEventListener("click", (e) => {
  // e는 MouseEvent로 자동 추론
  console.log(e.clientX, e.clientY);
});
