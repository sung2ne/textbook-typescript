
// 튜플 반환 형태만 보이는 단순화 예 (React의 useState처럼 [값, 변경 함수]를 돌려줍니다)
// 반환된 state는 갱신되지 않으므로 값이 바뀌는 훅은 아닙니다. 상태를 가진 실제 훅은 PART 07 Ch 06에서 만듭니다
function useToggle(initial: boolean): [boolean, () => void] {
  let state = initial;
  const toggle = () => { state = !state; };
  return [state, toggle];
}

const [isOpen, toggleOpen] = useToggle(false);
