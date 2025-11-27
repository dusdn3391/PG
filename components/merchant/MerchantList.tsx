"use client";

import { useEffect, useState, useMemo } from "react";
import { Merchant, MerchantStatus, MerchantCode } from "../../types/merchant";
import { fetchMerchants, fetchMerchantCode } from "../../lib/api";
import styles from "../../styles/Merchant.module.css";
import MerchantDetailModal from "./MerchantDetailModal";

export default function MerchantListPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [merchantCodes, setMerchantCodes] = useState<MerchantCode[]>([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState<MerchantStatus | "ALL">("ALL");

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [selectedMchtCode, setSelectedMchtCode] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (mchtCode: string) => {
    setSelectedMchtCode(mchtCode);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedMchtCode(null);
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const merchantData = await fetchMerchants();
      const codeData = await fetchMerchantCode();

      setMerchants(merchantData);
      setMerchantCodes(codeData);
    } catch (err) {
      console.error("가맹점 데이터 불러오기 오류:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const defaultPageByStatus: Record<MerchantStatus | "ALL", number> = {
    READY: 1,
    ACTIVE: 1,
    INACTIVE: 1,
    CLOSED: 1,
    ALL: 1,
  };

  useEffect(() => {
    setCurrentPage(defaultPageByStatus[filter]);
  }, [filter]);

  const getDescription = (status: MerchantStatus) =>
    merchantCodes.find((item) => item.code === status)?.description ?? status;

  const filteredMerchants = useMemo(() => {
    if (filter === "ALL") return merchants;
    return merchants.filter((m) => m.status === filter);
  }, [merchants, filter]);

  const totalPage = Math.ceil(filteredMerchants.length / pageSize);
  const paginatedMerchants = filteredMerchants.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const countByStatus = (status: MerchantStatus) =>
    merchants.filter((m) => m.status === status).length;

  if (loading) return <p>가맹점 데이터를 불러오는 중...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>가맹점 목록</h1>

      <div className={styles.statusSummary}>
        {merchantCodes.map((code) => (
          <span key={code.code}>
            {code.description}: {countByStatus(code.code)}개
          </span>
        ))}
      </div>

      <div className={styles.filterWrapper}>
        <button
          className={`${styles.filterBtn} ${
            filter === "ALL" ? styles.activeBtn : ""
          }`}
          onClick={() => setFilter("ALL")}
        >
          전체
        </button>

        {merchantCodes.map((code) => (
          <button
            key={code.code}
            className={`${styles.filterBtn} ${
              filter === code.code ? styles.activeBtn : ""
            }`}
            onClick={() => setFilter(code.code)}
          >
            {code.description}
          </button>
        ))}
      </div>

      {/* Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>가맹점 코드</th>
            <th>가맹점명</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>
          {paginatedMerchants.map((m) => (
            <tr
              key={m.mchtCode}
              onClick={() => openModal(m.mchtCode)}
              className={styles.clickableRow}
            >
              <td>{m.mchtCode}</td>
              <td>{m.mchtName}</td>
              <td>
                <span className={`${styles.status} ${styles[m.status]}`}>
                  {getDescription(m.status)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          이전
        </button>
        <span>
          {currentPage} / {totalPage}
        </span>
        <button
          disabled={currentPage === totalPage}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          다음
        </button>
      </div>

      {modalOpen && selectedMchtCode && (
        <MerchantDetailModal mchtCode={selectedMchtCode} onClose={closeModal} />
      )}
    </div>
  );
}
