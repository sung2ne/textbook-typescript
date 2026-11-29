
type UserRole = "admin" | "editor" | "viewer";

// Before — 모든 필드가 한 타입에 뭉쳐있음
interface EntityBefore {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  email: string;
  role: UserRole;
  price?: number;
  category?: string;
}

// After — 역할별로 분리, 인터섹션으로 조합
interface Identifiable {
  id: string;
}

interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
}

interface ProductInfo {
  price: number;
  category: string;
}

// 조합
type User = Identifiable & Timestamped & UserProfile;
type Product = Identifiable & Timestamped & ProductInfo;

// user와 product는 이미 있다고 가정한 선언입니다
declare const user: User;
declare const product: Product;

// 공통 로직은 공통 타입으로
function getAge(entity: Timestamped): number {
  return Date.now() - entity.createdAt.getTime();
}

getAge(user);    // 정상
getAge(product); // 정상
