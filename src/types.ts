export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age?: number;
  phone?: string;
  createdAt?: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}
