"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./layout.module.css";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: "/", label: "대시보드" },
    { href: "/merchants", label: "가맹점 관리" },
    { href: "/payments", label: "결제 관리" },
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navLink} ${
              pathname === item.href ? styles.activeLink : ""
            }`}
          >
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
