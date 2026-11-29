
interface ApiOptions<TData = unknown, TError = Error> {
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  onSuccess: (data: TData) => void;
  onError: (error: TError) => void;
}

// TData = unknown, TError = Error가 기본값
function createApiCall<TData = unknown, TError = Error>(
  options: ApiOptions<TData, TError>
) {
  return options;
}

// 기본값 사용 — TData, TError 생략 가능
createApiCall({
  url: "/api/data",
  method: "GET",
  onSuccess: (data) => console.log(data), // data: unknown
  onError: (err) => console.error(err),   // err: Error
});

// 명시적으로 타입 지정
interface User { id: number; name: string; }
interface AppError { code: number; message: string; }

createApiCall<User, AppError>({
  url: "/api/users/1",
  method: "GET",
  onSuccess: (user) => console.log(user.name), // user: User
  onError: (err) => console.error(err.code),   // err: AppError
});
