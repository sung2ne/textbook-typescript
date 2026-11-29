
// Express의 Request 타입에 user 속성 추가
declare namespace Express {
  interface Request {
    user?: {
      id: number;
      name: string;
      role: "admin" | "user";
    };
    sessionId?: string;
  }
}
