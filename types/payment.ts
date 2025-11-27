export interface Payment {
  paymentCode: string;
  mchtCode: string;
  amount: string;
  currency: string;
  payType: string;
  status: PaymentStatus;
  paymentAt: string;
}

export interface PaymentResponse {
  status: number;
  message: string;
  data: Payment[];
}

export interface DashboardStats {
  totalAmount: number;
  totalCount: number;
  activeMerchants: number;
  approvedCount: number;
  cancelledCount: number;
  failedCount: number;
}

export type PaymentType = "DEVICE" | "MOBILE" | "ONLINE" | "BILLING" | "VACT";
export type Currency = "KRW" | "USD";
export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "CANCELLED";

export interface PaymentStatusCode {
  code: PaymentStatus;
  description: string;
}

export interface PaymentTypeCode {
  type: PaymentType;
  description: string;
}
