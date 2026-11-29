
// 콜백 타입 정의
type SuccessCallback = (data: string) => void;
type ErrorCallback = (error: Error) => void;

function fetchData(
  url: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
): void {
  // ...
}

fetchData(
  "/api/data",
  (data) => console.log(data),   // data: string으로 자동 추론
  (err) => console.error(err)    // err: Error로 자동 추론
);
