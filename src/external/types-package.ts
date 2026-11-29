
import _ from "lodash";
import express, { Request, Response } from "express";

// @types/lodash 덕분에 타입 안전하게 사용
const numbers = [1, 2, 3, 4, 5];
const doubled = _.map(numbers, (n) => n * 2); // number[]
const sum = _.sum(numbers);                   // number
const grouped = _.groupBy(numbers, (n) => n % 2 === 0 ? "even" : "odd");
// Dictionary<number[]> — 키는 임의의 문자열이며 { [index: string]: number[] } 꼴

// @types/express 덕분에 타입 안전
const app = express();

app.get("/users", (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  res.json({ page, users: [] });
});
