import styles from "../../styles/Dashboard.module.css";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
}

export default function StatCard({ title, value, subtitle }: StatCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardValue}>{value}</p>
      {subtitle && <p className={styles.cardSubtitle}>{subtitle}</p>}
    </div>
  );
}
