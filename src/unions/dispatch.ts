
type Action =
  | { type: "INCREMENT"; by: number }
  | { type: "DECREMENT"; by: number }
  | { type: "RESET" };

interface State {
  count: number;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + action.by };

    case "DECREMENT":
      return { count: state.count - action.by };

    case "RESET":
      return { count: 0 };
  }
}

// 사용
let state: State = { count: 0 };
state = reducer(state, { type: "INCREMENT", by: 5 }); // { count: 5 }
state = reducer(state, { type: "DECREMENT", by: 2 }); // { count: 3 }
state = reducer(state, { type: "RESET" });             // { count: 0 }
