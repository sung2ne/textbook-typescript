import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[Error]', err);

  // express.json()이 본문의 JSON 문법 오류를 만나면 던지는 에러
  if (err instanceof SyntaxError && 'type' in err && err.type === 'entity.parse.failed') {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: '요청 본문이 올바른 JSON이 아닙니다.',
      statusCode: 400,
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.errorCode,
      message: err.message,
      statusCode: err.statusCode,
    });
    return;
  }

  // 예상치 못한 에러
  if (err instanceof Error) {
    res.status(500).json({
      error: 'INTERNAL_ERROR',
      message: process.env.NODE_ENV === 'production' ? '서버 오류가 발생했습니다.' : err.message,
      statusCode: 500,
    });
    return;
  }

  res.status(500).json({
    error: 'UNKNOWN_ERROR',
    message: '알 수 없는 오류가 발생했습니다.',
    statusCode: 500,
  });
}
