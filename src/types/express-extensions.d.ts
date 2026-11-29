
import "express";

// Express Request에 커스텀 속성 추가
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        name: string;
        role: "admin" | "user";
      };
      requestId: string;
    }
  }
}
