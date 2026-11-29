
// 나쁜 패턴
interface OrderBad {
  status: any;
  paymentMethod: string;
}

// 좋은 패턴
type OrderStatus = "pending" | "confirmed" | "shipping" | "delivered" | "cancelled";
type PaymentMethod = "card" | "transfer" | "paypal";

interface Order {
  id: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  amount: number;
}

function updateStatus(order: Order, newStatus: OrderStatus): Order {
  return { ...order, status: newStatus };
}

// updateStatus(order, "processing"); // 컴파일 에러 — 잘못된 상태 즉시 감지
