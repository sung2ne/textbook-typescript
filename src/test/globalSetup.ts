import { execSync } from 'node:child_process';

export default function setup() {
  // prisma/test.db에 마이그레이션을 적용한다. 이미 적용했다면 아무 일도 하지 않는다
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: 'file:./test.db' },
    stdio: 'inherit',
  });
}
