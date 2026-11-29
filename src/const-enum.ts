
const enum HttpMethod {
  Get    = "GET",
  Post   = "POST",
  Put    = "PUT",
  Delete = "DELETE",
}

function request(url: string, method: HttpMethod) {
  fetch(url, { method });
}

request("/api/users", HttpMethod.Get);
// tsc로 통째 컴파일한 결과: request("/api/users", "GET");
// 이때 HttpMethod 객체 자체는 출력에 포함되지 않음
