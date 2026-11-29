import { prisma } from '../db/prisma.js';

beforeEach(async () => {
  // 각 테스트 전 데이터 초기화
  await prisma.todo.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});
