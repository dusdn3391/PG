export interface Merchant {
  mchtCode: string;
  mchtName: string;
  status: "READY" | "ACTIVE" | "INACTIVE" | "CLOSED";
  bizType: string;
}

export type MerchantStatus = "READY" | "ACTIVE" | "INACTIVE" | "CLOSED";

export interface MerchantCode {
  code: MerchantStatus;
  description: string;
}

export interface MerchantCodeDetail {
  mchtCode: string;
  mchtName: string;
  status: MerchantStatus;
  bizType: string;
  bizNo: string;
  registeredAt: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  phone?: string;
  address?: string;
  ownerName?: string;
}
