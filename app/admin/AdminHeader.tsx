import styles from "./admin.module.css";

export default function AdminHeader() {
  return (
    <div className={styles.header}>
      <h1>Quản Trị Hệ Thống</h1>
      <div>Admin 👤</div>
    </div>
  );
}