
type AppEvent =
  | { type: "USER_LOGIN"; userId: string; timestamp: number }
  | { type: "USER_LOGOUT"; userId: string }
  | { type: "ITEM_ADDED"; itemId: string; quantity: number }
  | { type: "ITEM_REMOVED"; itemId: string }
  | { type: "ORDER_PLACED"; orderId: string; total: number };

function logEvent(event: AppEvent): void {
  switch (event.type) {
    case "USER_LOGIN":
      console.log(`로그인: ${event.userId} at ${event.timestamp}`);
      break;

    case "USER_LOGOUT":
      console.log(`로그아웃: ${event.userId}`);
      break;

    case "ITEM_ADDED":
      console.log(`상품 추가: ${event.itemId} x${event.quantity}`);
      break;

    case "ITEM_REMOVED":
      console.log(`상품 제거: ${event.itemId}`);
      break;

    case "ORDER_PLACED":
      console.log(`주문 완료: ${event.orderId}, 합계 ${event.total}원`);
      break;
  }
}
