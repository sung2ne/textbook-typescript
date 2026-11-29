
export interface Product {
  id: number;
  title: string;
  price: number;
}

export function createProduct(title: string, price: number): Product {
  return { id: Date.now(), title, price };
}
