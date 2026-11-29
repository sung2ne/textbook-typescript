
class NetworkError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "NetworkError";
  }
}

class ValidationError extends Error {
  constructor(
    public field: string,
    message: string
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

function handleError(error: unknown): string {
  if (error instanceof NetworkError) {
    // NetworkError 타입으로 좁혀져서 statusCode에 접근 가능
    return `네트워크 오류 ${error.statusCode}: ${error.message}`;
  }

  if (error instanceof ValidationError) {
    // ValidationError 타입으로 좁혀져서 field에 접근 가능
    return `검증 오류 (${error.field}): ${error.message}`;
  }

  if (error instanceof Error) {
    return `일반 오류: ${error.message}`;
  }

  return "알 수 없는 오류";
}
