
// Express Request에 userId 추가
declare namespace Express {
  interface Request {
    userId?: number;
  }
}

// 이 선언이 Express 타입에 합쳐지면 req.userId로 접근할 수 있다 (합쳐지는 조건은 아래 설명)
