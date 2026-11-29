import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,  // describe, it, expect 등을 import 없이 전역으로 사용
    environment: 'node',
    // 컴파일한 dist/ 안의 테스트 파일은 실행하지 않는다
    include: ['src/**/*.test.ts'],
    // 개발 DB(dev.db)가 아니라 테스트 전용 DB 파일을 쓴다
    env: { DATABASE_URL: 'file:./test.db' },
    // 테스트 파일들이 같은 DB를 동시에 비우지 않도록 파일을 하나씩 실행한다
    fileParallelism: false,
    globalSetup: ['./src/test/globalSetup.ts'],
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
});
