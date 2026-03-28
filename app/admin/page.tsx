"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./admin.module.css";
import Customers from "./components/Customers";
import Restaurant from "./components/Restaurant";
import Account from "./components/Account";
import Category from "./components/CategoryPage";
import Menu from "./components/Menu";
import User from "./components/User";
import Shipper from "./components/Shipper";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();

  const [activeSection, setActiveSection] = useState("dashboard");
  const [loading, setLoading] = useState(true);

  // ✅ CHECK LOGIN + ROLE CHUẨN
  useEffect(() => {
    const token = localStorage.getItem("token");

    // ❌ chưa login
    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const user: any = jwtDecode(token);
      console.log("USER:", user);

      // ✅ lấy role mọi trường hợp
      const roleRaw = user?.IdLoaiTaiKhoan || user?.role || user?.Role;

      const role = String(roleRaw).toLowerCase();
      console.log("ROLE:", role);

      // ❌ không phải admin
      if (role !== "1" && role !== "admin") {
        router.replace("/home");
        return;
      }

      // ✅ OK → cho render
      setLoading(false);
    } catch (err) {
      router.replace("/login");
    }
  }, []);

  // ✅ CHỐNG FLASH
  if (loading) return <div>Loading...</div>;

  const renderSection = (id: string) =>
    activeSection === id
      ? `${styles.contentSection} ${styles.active}`
      : styles.contentSection;

  return (
    <>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logoText}>HUSA FOOD</div>
        </div>

        <ul className={styles.sidebarMenu}>
          {[
            { id: "dashboard", text: "Tổng Quan" },
            { id: "account", text: "Tài Khoản" },
            { id: "user", text: "Quản lý thông tin cá nhân" },
            { id: "menu", text: "Quản Lý Menu" },
            { id: "categories", text: "Category" },
            { id: "restaurant-info", text: "Nhà Hàng" },
            { id: "shipper", text: "Shipper" },
            { id: "settings", text: "Cài Đặt" },
          ].map((item) => (
            <li
              key={item.id}
              className={activeSection === item.id ? styles.active : ""}
              onClick={() => setActiveSection(item.id)}
            >
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Main */}
      <div className={styles.mainContent}>
        <div className={styles.adminHeader}>
          <h1>Quản Trị</h1>

          <div>
            <Link href="/home">Home</Link>
          </div>
        </div>

        {/* DASHBOARD */}
        <div className={renderSection("dashboard")}>
          <h2>Dashboard</h2>
        </div>
          <div className={renderSection("shipper")}>
          <Shipper />
        </div>

        <div className={renderSection("customers")}>
          <Customers />
        </div>

        <div className={renderSection("account")}>
          <Account />
        </div>

        <div className={renderSection("user")}>
          <User />
        </div>

        <div className={renderSection("categories")}>
          <Category />
        </div>

        <div className={renderSection("restaurant-info")}>
          <Restaurant />
        </div>

        <div className={renderSection("menu")}>
          <Menu />
        </div>

        <div className={renderSection("settings")}>
          <h2>Cài đặt</h2>
        </div>
      </div>
    </>
  );
}
