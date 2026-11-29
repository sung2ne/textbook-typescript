import express from 'express';
import todosRouter from './routes/todos.js';
import { errorHandler } from './middleware/errorHandler.js';
// config는 todosRouter 뒤에 가져온다. @prisma/client가 로드될 때 .env를 읽기 때문이다
import { config } from './config.js';

const app = express();
const PORT = config.port;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/todos', todosRouter);

// 에러 핸들러는 반드시 마지막에 등록
app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
  });
}

export default app;
