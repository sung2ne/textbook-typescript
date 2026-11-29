
type Result<T> =
  | { status: "success"; data: T }
  | { status: "error"; message: string; code: number }
  | { status: "loading" };

function handleResult<T>(result: Result<T>): string {
  if (result.status === "success") {
    // { status: "success"; data: T }
    return `완료: ${JSON.stringify(result.data)}`;
  }

  if (result.status === "error") {
    // { status: "error"; message: string; code: number }
    return `오류 [${result.code}]: ${result.message}`;
  }

  // { status: "loading" }
  return "로딩 중...";
}
