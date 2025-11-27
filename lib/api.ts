import axios from "axios";
import type {
  Payment,
  PaymentStatusCode,
  PaymentTypeCode,
} from "../types/payment";
import type {
  Merchant,
  MerchantCode,
  MerchantCodeDetail,
} from "../types/merchant";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_LOCAL_API_BASE,
});

export default api;

// 결제 리스트
export const fetchPayments = async (): Promise<Payment[]> => {
  const res = await api.get("/payments/list");
  return res.data.data || [];
};

// 결제 상태 코드 리스트 조회
export const fetchPaymentStatus = async (): Promise<PaymentStatusCode[]> => {
  const res = await api.get("/common/payment-status/all");
  return res.data.data || [];
};
export const fetchPaymentTypeCode = async (): Promise<PaymentTypeCode[]> => {
  const res = await api.get("/common/paymemt-type/all");
  return res.data.data || [];
};
// 가맹점 리스트
export const fetchMerchants = async (): Promise<Merchant[]> => {
  const res = await api.get("/merchants/list");
  return res.data.data || [];
};

// 가맹점 상태 코드
export const fetchMerchantCode = async (): Promise<MerchantCode[]> => {
  const res = await api.get("/common/mcht-status/all");
  return res.data.data || [];
};

// 가맹점 코드 상세
export const fetchMerchantCodeDetail = async (
  mchtCode: string
): Promise<MerchantCodeDetail> => {
  const res = await api.get(`/merchants/details/${mchtCode}`);
  return res.data.data; // 단일 객체
};
