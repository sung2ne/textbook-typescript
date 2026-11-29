import request from 'supertest';
import app from '../index.js';

describe('GET /todos', () => {
  it('빈 배열을 반환한다', async () => {
    const res = await request(app).get('/todos');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: [] });
  });

  it('생성한 할 일 목록을 반환한다', async () => {
    await request(app)
      .post('/todos')
      .send({ title: '첫 번째 할 일' });

    const res = await request(app).get('/todos');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('첫 번째 할 일');
  });
});

describe('POST /todos', () => {
  it('새 할 일을 생성하고 201을 반환한다', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ title: '새로운 할 일' });

    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe('새로운 할 일');
    expect(res.body.data.completed).toBe(false);
    expect(res.body.message).toBe('할 일이 생성되었습니다.');
  });

  it('title이 없으면 400을 반환한다', async () => {
    const res = await request(app)
      .post('/todos')
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('VALIDATION_ERROR');
  });
});

describe('GET /todos/:id', () => {
  it('존재하는 할 일을 반환한다', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: '조회할 할 일' });

    const { id } = created.body.data;
    const res = await request(app).get(`/todos/${id}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(id);
  });

  it('존재하지 않는 id는 404를 반환한다', async () => {
    const res = await request(app).get('/todos/99999');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('NOT_FOUND');
  });
});

describe('PATCH /todos/:id', () => {
  it('할 일 완료 상태를 변경한다', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: '수정할 할 일' });

    const { id } = created.body.data;
    const res = await request(app)
      .patch(`/todos/${id}`)
      .send({ completed: true });

    expect(res.status).toBe(200);
    expect(res.body.data.completed).toBe(true);
  });
});

describe('DELETE /todos/:id', () => {
  it('할 일을 삭제하고 204를 반환한다', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: '삭제할 할 일' });

    const { id } = created.body.data;
    const res = await request(app).delete(`/todos/${id}`);

    expect(res.status).toBe(204);
  });
});
