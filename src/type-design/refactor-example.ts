
// Before — 실무에서 자주 보이는 "일단 돌아는 가는" 타입
interface InvoiceBefore {
  id: any;
  customerId: any;
  items: any[];
  status: string;
  total: number;
  paidAt: string | null;
  metadata: object;
}

// After — 타입이 비즈니스 규칙을 표현
type InvoiceId = string & { readonly __brand: "InvoiceId" };
type CustomerId = string & { readonly __brand: "CustomerId" };

interface LineItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";

interface InvoiceMeta {
  notes?: string;
  tags: string[];
}

type Invoice =
  | {
      status: "draft" | "sent" | "overdue";
      id: InvoiceId;
      customerId: CustomerId;
      items: LineItem[];
      total: number;
      paidAt: null;
      metadata: InvoiceMeta;
    }
  | {
      status: "paid";
      id: InvoiceId;
      customerId: CustomerId;
      items: LineItem[];
      total: number;
      paidAt: Date; // paid 상태에서는 반드시 존재
      metadata: InvoiceMeta;
    };

function markAsPaid(invoice: Invoice): Invoice {
  if (invoice.status === "paid") {
    throw new Error("이미 결제된 청구서입니다.");
  }
  return { ...invoice, status: "paid", paidAt: new Date() };
}
