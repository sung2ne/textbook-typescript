
// 공통 응답 메타데이터
type ApiMeta = {
  requestId: string;
  timestamp: number;
};

// 각 엔드포인트별 데이터
type UserData = {
  id: number;
  name: string;
};

type PostData = {
  id: number;
  title: string;
  content: string;
};

// API 응답 = 데이터 + 공통 메타
type UserResponse = UserData & ApiMeta;
type PostResponse = PostData & ApiMeta;

function wrapResponse<T>(data: T): T & ApiMeta {
  return {
    ...data,
    requestId: crypto.randomUUID(),
    timestamp: Date.now(),
  };
}
