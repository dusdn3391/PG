"use client";

import { useEffect, useState } from "react";
import {
  Payment,
  DashboardStats,
  PaymentStatusCode,
  PaymentTypeCode,
} from "../../types/payment";
import { Merchant, MerchantCode } from "../../types/merchant";
import {
  fetchPayments,
  fetchMerchants,
  fetchMerchantCode,
  fetchPaymentStatus,
  fetchPaymentTypeCode,
} from "../../lib/api";

import StatCard from "./StatCard";
import PaymentTable from "./PaymentTable";
import BarChart from "./Chart/BarChart";
import DoughnutChart from "./Chart/DoughnutChart";

import styles from "../../styles/Dashboard.module.css";

export default function Dashboard() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [merchantStatuses, setMerchantStatuses] = useState<MerchantCode[]>([]);
  const [paymentTypes, setPaymentTypes] = useState<PaymentTypeCode[]>([]);
  const [paymentStatuses, setPaymentStatuses] = useState<PaymentStatusCode[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState<DashboardStats>({
    totalAmount: 0,
    totalCount: 0,
    activeMerchants: 0,
    approvedCount: 0,
    cancelledCount: 0,
    failedCount: 0,
  });

  // 대시보드 데이터 fetch
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const paymentData = await fetchPayments();

      const sortedPayments = [...paymentData].sort(
        (a, b) =>
          new Date(b.paymentAt).getTime() - new Date(a.paymentAt).getTime()
      );
      setPayments(sortedPayments);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const todayPayments = sortedPayments.filter(
        (p) => new Date(p.paymentAt) >= today
      );
      const krwPayments = todayPayments.filter((p) => p.currency === "KRW");

      const totalAmount = krwPayments
        .filter((p) => p.status === "SUCCESS")
        .reduce((sum, p) => sum + parseFloat(p.amount), 0);

      const totalCount = todayPayments.length;
      const approvedCount = todayPayments.filter(
        (p) => p.status === "SUCCESS"
      ).length;
      const cancelledCount = todayPayments.filter(
        (p) => p.status === "CANCELLED"
      ).length;
      const failedCount = todayPayments.filter(
        (p) => p.status === "FAILED"
      ).length;

      setStats({
        totalAmount,
        totalCount,
        approvedCount,
        cancelledCount,
        failedCount,
        activeMerchants: new Set(todayPayments.map((p) => p.mchtCode)).size,
      });
    } catch (err) {
      console.error(err);
      setError("결제 데이터를 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 최근 30일 결제 상태별 통계 (BarChart)
  const getMonthlyStatus = () => {
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);

    const last30DaysPayments = payments.filter(
      (p) => new Date(p.paymentAt) >= thirtyDaysAgo
    );

    const statusCounts = last30DaysPayments.reduce((acc, cur) => {
      acc[cur.status] = (acc[cur.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return paymentStatuses.map((s) => ({
      code: s.code,
      description: s.description,
      count: statusCounts[s.code] || 0,
    }));
  };

  // 최근 30일 결제 수단별 통계 (DoughnutChart)
  const getPaymentTypeSummary = () => {
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);

    const last30DaysPayments = payments.filter(
      (p) => new Date(p.paymentAt) >= thirtyDaysAgo
    );

    const typeCounts = last30DaysPayments.reduce((acc, cur) => {
      acc[cur.payType] = (acc[cur.payType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return paymentTypes.map((type) => ({
      type: type.type,
      description: type.description,
      count: typeCounts[type.type] || 0,
    }));
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 가맹점
        const merchantData = await fetchMerchants();
        setMerchants(merchantData);

        const merchantStatusData = await fetchMerchantCode();
        setMerchantStatuses(merchantStatusData);

        // 결제 상태 코드
        const paymentStatusData = await fetchPaymentStatus();
        setPaymentStatuses(paymentStatusData);

        const typeData = await fetchPaymentTypeCode();
        setPaymentTypes(typeData);
      } catch (err) {
        console.error(err);
        setError("데이터를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
    fetchDashboardData();
  }, []);

  const buildMerchantSubtitle = () => {
    return merchantStatuses
      .filter((status) => status.code !== "ACTIVE")
      .map((status) => {
        const count = merchants.filter((m) => m.status === status.code).length;
        return `${status.description} ${count}개`;
      })
      .join(" / ");
  };

  const monthlyStatus = getMonthlyStatus();
  const payTypeSummary = getPaymentTypeSummary();

  if (loading) return <p>데이터를 불러오는 중...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>대시보드</h1>
        <p className={styles.headerDate}>
          {new Date().toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long",
          })}
        </p>
      </div>

      {/* 📊 통계 카드 */}
      <div className={styles.gridCards}>
        <StatCard
          title="오늘 총 거래액"
          value={`₩${Math.round(stats.totalAmount).toLocaleString()}`}
        />
        <StatCard
          title="거래 건수"
          value={stats.totalCount.toString()}
          subtitle={`승인 ${stats.approvedCount}건`}
        />
        <StatCard
          title="가맹점 상태"
          value={merchants
            .filter((m) => m.status === "ACTIVE")
            .length.toString()}
          subtitle={buildMerchantSubtitle()}
        />
      </div>

      <div className={styles.chartSection}>
        <div className={styles.chartCard}>
          <h2>최근 30일 결제 상태 통계</h2>
          <div className={styles.chartsize}>
            <BarChart data={monthlyStatus} />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h2>최근 30일 결제 수단별 통계</h2>
          <div className={styles.chartsize}>
            <DoughnutChart data={payTypeSummary} />
          </div>
        </div>
      </div>

      <PaymentTable payments={payments} />
    </div>
  );
}
