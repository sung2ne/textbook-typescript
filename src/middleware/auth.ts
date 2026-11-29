
import { Request, Response, NextFunction } from "express";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const token = req.headers.authorization;

  if (!token) {
    res.status(401).json({ error: "인증 토큰이 없습니다" });
    return;
  }

  // req.user는 이제 타입이 정의됨
  req.user = { id: 1, name: "Alice", role: "user" };
  next();
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // req.user가 타입 안전하게 접근 가능
  if (req.user?.role !== "admin") {
    res.status(403).json({ error: "관리자 권한이 필요합니다" });
    return;
  }
  next();
}
