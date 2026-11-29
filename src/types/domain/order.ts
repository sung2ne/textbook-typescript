
export type OrderStatus = "pending" | "paid" | "shipped";

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface Order {
  id: number;
  items: OrderItem[];
  status: OrderStatus;
}
