import styles from "./layout.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h2>PG</h2>
      <span>관리자</span>
    </header>
  );
}
