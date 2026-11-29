
type Action =
  | { type: "INCREMENT"; by: number }
  | { type: "DECREMENT"; by: number }
  | { type: "SET"; value: number }
  | { type: "RESET" };

interface State {
  count: number;
  history: number[];
}

function assertNever(value: never): never {
  // never에는 속성이 없어서 오류 메시지를 만들 때만 단언이 필요하다
  throw new Error(`처리되지 않은 액션: ${(value as any).type}`);
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + action.by,
        history: [...state.history, state.count],
      };

    case "DECREMENT":
      return {
        count: state.count - action.by,
        history: [...state.history, state.count],
      };

    case "SET":
      return {
        count: action.value,
        history: [...state.history, state.count],
      };

    case "RESET":
      return { count: 0, history: [] };

    default:
      return assertNever(action);
  }
}
