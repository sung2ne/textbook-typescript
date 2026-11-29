
// 타입만 가져올 때 명시 — 컴파일 뒤 반드시 지워지고, 파일을 하나씩 변환하는 도구(Vite 등)도 타입인지 알 수 있음
import type { User } from "./user";
import type { Product } from "./product";

// 일반 값과 타입을 함께 가져올 때
import { createUser, type User as UserType } from "./user";
