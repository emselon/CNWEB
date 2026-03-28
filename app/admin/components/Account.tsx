"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import AddAccount from "./AddAccount";

export default function Account() {
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/taikhoan", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (Array.isArray(result)) {
        setData(result);
      } else if (Array.isArray(result.data)) {
        setData(result.data);
      } else {
        setData([]);
      }
    } catch (err) {
      console.error("Lỗi fetch:", err);
      setData([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= DELETE =================
  const handleDelete = async (id: number) => {
    if (!confirm("Xóa tài khoản?")) return;

    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/taikhoan/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchData();
  };

  // ================= TOGGLE =================
  const handleToggle = async (id: number) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/taikhoan/toggle/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchData();
  };

  // ================= SEARCH =================
  const filtered = data.filter((item) =>
    item?.TenDangNhap?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>👤 Quản lý tài khoản</h2>

      {/* 🔥 BUTTON ADD */}
      <button onClick={() => setShowAdd(true)}>
        ➕ Thêm tài khoản
      </button>

      <input
        placeholder="Tìm tài khoản..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchInput}
      />

      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên đăng nhập</th>
            <th>Role</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <tr key={item.IdTaiKhoan}>
                <td>{item.IdTaiKhoan}</td>
                <td>{item.TenDangNhap}</td>
                <td>{item.IdLoaiTaiKhoan}</td>

                <td>
                  {item.TrangThai ? "🟢 Hoạt động" : "🔴 Đã khóa"}
                </td>

                <td>
                  <button onClick={() => handleToggle(item.IdTaiKhoan)}>
                    {item.TrangThai ? "Khóa" : "Mở"}
                  </button>

                  <button
                    className={styles.btnDanger}
                    onClick={() => handleDelete(item.IdTaiKhoan)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5}>Không có dữ liệu</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🔥 MODAL */}
      {showAdd && (
        <AddAccount
          close={() => setShowAdd(false)}
          reload={fetchData}
        />
      )}
    </div>
  );
}