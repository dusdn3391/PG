"use client";

import { useEffect, useState } from "react";
import { fetchMerchantCodeDetail } from "@/lib/api";
import { MerchantCodeDetail } from "@/types/merchant";
import styles from "@/styles/MerchantModal.module.css";

interface MerchantDetailModalProps {
  mchtCode: string;
  onClose: () => void;
}

export default function MerchantDetailModal({
  mchtCode,
  onClose,
}: MerchantDetailModalProps) {
  const [detail, setDetail] = useState<MerchantCodeDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const loadDetail = async () => {
    try {
      const data = await fetchMerchantCodeDetail(mchtCode);
      setDetail(data);
    } catch (err) {
      console.error("상세 조회 에러:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [mchtCode]);

  if (loading)
    return <div className={styles.modal}>상세 정보를 불러오는 중...</div>;

  if (!detail) return <div className={styles.modal}>데이터가 없습니다</div>;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>
        <h2 className={styles.title}>가맹점 상세 정보</h2>

        <div className={styles.detailBox}>
          <div className={styles.row}>
            <span>가맹점 코드</span>
            <strong>{detail.mchtCode}</strong>
          </div>

          <div className={styles.row}>
            <span>가맹점명</span>
            <strong>{detail.mchtName}</strong>
          </div>

          <div className={styles.row}>
            <span>상태</span>
            <strong>{detail.status}</strong>
          </div>

          <div className={styles.row}>
            <span>업종</span>
            <strong>{detail.bizType}</strong>
          </div>

          <div className={styles.row}>
            <span>사업자번호</span>
            <strong>{detail.bizNo}</strong>
          </div>

          <div className={styles.row}>
            <span>주소</span>
            <strong>{detail.address}</strong>
          </div>

          <div className={styles.row}>
            <span>연락처</span>
            <strong>{detail.phone}</strong>
          </div>

          <div className={styles.row}>
            <span>Email</span>
            <strong>{detail.email}</strong>
          </div>

          <div className={styles.row}>
            <span>등록일</span>
            <strong>{new Date(detail.registeredAt).toLocaleString()}</strong>
          </div>

          <div className={styles.row}>
            <span>수정일</span>
            <strong>{new Date(detail.updatedAt).toLocaleString()}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
