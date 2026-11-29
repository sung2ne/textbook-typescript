
interface User {
  id: number;
  name: string;
}

// 나쁜 타입 — 불가능한 상태가 표현 가능
interface AsyncStateBad {
  isLoading: boolean;
  data?: User[];
  error?: string;
  // isLoading=true이면서 data가 있는 것은 말이 안 됨
  // isLoading=false이면서 data도 error도 없는 것도 말이 안 됨
}

// 좋은 타입 — 판별 유니온으로 불가능한 상태 제거
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

type UserListState = AsyncState<User[]>;

function renderState(state: UserListState) {
  switch (state.status) {
    case "idle":
      return "아직 로드하지 않았습니다.";
    case "loading":
      return "불러오는 중...";
    case "success":
      return `${state.data.length}명의 사용자`;
    case "error":
      return `오류 발생: ${state.error}`;
  }
}
