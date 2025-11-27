import styles from "../../styles/Dashboard.module.css";

interface StatusCardProps {
  label: string;
  count: number;
}

export default function StatusCard({ label, count }: StatusCardProps) {
  return (
    <div className={styles.statusCard}>
      <div className={styles.statusTop}>
        <span className={styles.statusLabel}>{label}</span>
      </div>
      <div className={styles.statusTop}>
        <span className={styles.statusCount}>{count}건</span>
      </div>
    </div>
  );
}
