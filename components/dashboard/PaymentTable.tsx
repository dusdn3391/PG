import type { Payment } from "../../types/payment";
import styles from "../../styles/Dashboard.module.css";

interface PaymentTableProps {
  payments: Payment[];
}

export default function PaymentTable({ payments }: PaymentTableProps) {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>결제코드</th>
            <th>가맹점코드</th>
            <th>금액</th>
            <th>상태</th>
            <th>결제수단</th>
            <th>시간</th>
          </tr>
        </thead>
        <tbody>
          {payments.slice(0, 5).map((p) => (
            <tr key={p.paymentCode}>
              <td>{p.paymentCode}</td>
              <td>{p.mchtCode}</td>
              <td>
                {p.currency === "KRW" ? "₩" : "$"}
                {parseFloat(p.amount).toLocaleString()}
              </td>
              <td>
                <span
                  className={styles.statusBadge}
                  style={{
                    backgroundColor:
                      p.status === "SUCCESS"
                        ? "#d1fae5"
                        : p.status === "CANCELLED"
                        ? "#fee2e2"
                        : "#fef3c7",
                    color:
                      p.status === "SUCCESS"
                        ? "#065f46"
                        : p.status === "CANCELLED"
                        ? "#991b1b"
                        : "#78350f",
                  }}
                >
                  {p.status}
                </span>
              </td>
              <td>
                <span className={styles.payTypeBadge}>{p.payType}</span>
              </td>
              <td>
                {new Date(p.paymentAt).toLocaleString("ko-KR", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
            </tr>
          ))}
          {payments.length === 0 && (
            <tr>
              <td colSpan={6} className={styles.emptyState}>
                오늘 거래 내역이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
