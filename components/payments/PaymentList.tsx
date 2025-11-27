"use client";

import { useEffect, useState, useMemo } from "react";
import { fetchPayments, fetchPaymentStatus } from "@/lib/api";
import type { PaymentStatusCode, Payment } from "@/types/payment";
import styles from "@/styles/Payment.module.css";

export default function PaymentList() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [statusCodes, setStatusCodes] = useState<PaymentStatusCode[]>([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState<PaymentStatusCode["code"] | "ALL">(
    "ALL"
  );

  const [searchId, setSearchId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    searchId: "",
    startDate: "",
    endDate: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const loadData = async () => {
    try {
      setLoading(true);
      const [paymentsData, statusData] = await Promise.all([
        fetchPayments(),
        fetchPaymentStatus(),
      ]);
      setPayments(paymentsData);
      setStatusCodes(statusData);
    } catch (err) {
      console.error("결제 데이터 불러오기 오류:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const applyFilter = () => {
    if ((startDate && !endDate) || (!startDate && endDate)) {
      alert("시작 날짜와 종료 날짜를 모두 입력해주세요.");
      return;
    }

    setAppliedFilters({
      searchId,
      startDate,
      endDate,
    });

    setCurrentPage(1);
  };

  // 검색 필터 + 상태 필터
  const filteredPayments = useMemo(() => {
    const { searchId, startDate, endDate } = appliedFilters;

    let list = [...payments];

    if (searchId.trim() !== "") {
      list = list.filter((p) =>
        p.paymentCode.toLowerCase().includes(searchId.toLowerCase())
      );
    }

    if (startDate) {
      list = list.filter((p) => new Date(p.paymentAt) >= new Date(startDate));
    }

    if (endDate) {
      const endObj = new Date(endDate);
      endObj.setHours(23, 59, 59);
      list = list.filter((p) => new Date(p.paymentAt) <= endObj);
    }

    if (filter !== "ALL") {
      list = list.filter((p) => p.status === filter);
    }

    return list.sort(
      (a, b) =>
        new Date(b.paymentAt).getTime() - new Date(a.paymentAt).getTime()
    );
  }, [appliedFilters, filter, payments]);

  // 상태 버튼에 표시될 개수 계산
  const getStatusCount = (statusCode: string) => {
    const { searchId, startDate, endDate } = appliedFilters;

    return payments.filter((p) => {
      // 검색 필터 먼저
      const matchSearch =
        searchId === "" ||
        p.paymentCode.toLowerCase().includes(searchId.toLowerCase());

      const matchStart =
        !startDate || new Date(p.paymentAt) >= new Date(startDate);

      const matchEnd = (() => {
        if (!endDate) return true;
        const endObj = new Date(endDate);
        endObj.setHours(23, 59, 59);
        return new Date(p.paymentAt) <= endObj;
      })();

      const matchStatus = p.status === statusCode;

      return matchSearch && matchStart && matchEnd && matchStatus;
    }).length;
  };

  const totalPage = Math.ceil(filteredPayments.length / pageSize);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  if (loading) return <p>결제 데이터를 불러오는 중...</p>;

  return (
    <div className={styles.container}>
      <h1>결제 목록</h1>

      {/* 🔍 검색 UI */}
      <div className={styles.filter_container}>
        <div className={styles.filter_group}>
          <input
            type="text"
            placeholder="결제 ID 검색"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
        </div>

        <div className={styles.filter_group}>
          <label>시작 날짜 </label>
          <input
            title="date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className={styles.filter_group}>
          <label>종료 날짜 </label>
          <input
            title="date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <button onClick={applyFilter} className={styles.filter_btn}>
          검색하기
        </button>
      </div>

      {/* 상태 필터 */}
      <div className={styles.statusWrapper}>
        <button
          className={`${styles.statusBtn} ${
            filter === "ALL" ? styles.activeBtn : ""
          }`}
          onClick={() => setFilter("ALL")}
        >
          전체 ({filteredPayments.length})
        </button>

        {statusCodes.map((code) => (
          <button
            key={code.code}
            className={`${styles.statusBtn} ${
              filter === code.code ? styles.activeBtn : ""
            }`}
            onClick={() => setFilter(code.code)}
          >
            {code.description} ({getStatusCount(code.code)})
          </button>
        ))}
      </div>

      {/* 결제 목록 */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>결제 ID</th>
            <th>금액</th>
            <th>상태</th>
            <th>날짜</th>
          </tr>
        </thead>
        <tbody>
          {paginatedPayments.map((p) => (
            <tr key={p.paymentCode}>
              <td>{p.paymentCode}</td>
              <td>{p.amount.toLocaleString()}원</td>
              <td>
                {statusCodes.find((s) => s.code === p.status)?.description ??
                  p.status}
              </td>
              <td>{new Date(p.paymentAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 페이지네이션 */}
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
    </div>
  );
}
