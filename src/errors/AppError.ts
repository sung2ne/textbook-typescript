export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly errorCode: string,
    message: string
  ) {
    super(message);
    this.name = this.constructor.name;
    // TypeScript에서 Error 상속 시 프로토타입 체인 복원
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id: number | string) {
    super(404, 'NOT_FOUND', `${resource} (id: ${id})를 찾을 수 없습니다.`);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(400, 'VALIDATION_ERROR', message);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, 'CONFLICT', message);
  }
}

export class InternalError extends AppError {
  constructor(message = '서버 내부 오류가 발생했습니다.') {
    super(500, 'INTERNAL_ERROR', message);
  }
}
