"use client";
import styles from "./admin.module.css";

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <div className={styles.logoText}>HUSA FOOD</div>
      </div>

      <ul className={styles.menu}>
        <li>📊 Tổng Quan</li>
        <li>Tài Khoản</li>
        <li>📦 Sản Phẩm</li>
        <li>🛒 Đơn Hàng</li>
        <li>👥 Khách Hàng</li>
        <li>🏷 Danh Mục</li>
        <li>⚙ Cài Đặt</li>
      </ul>
    </div>
  );
}
