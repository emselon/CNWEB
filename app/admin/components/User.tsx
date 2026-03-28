"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import AddOfUser from "./AddOfUser";

interface User {
  IdUser: number;
  HoTen: string;
  SoDienThoai: string;
  Email: string;
  DiaChi: string;
  TrangThai: boolean;
}

export default function User() {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [selected, setSelected] = useState<User | null>(null);
  const [search, setSearch] = useState("");

  // Lấy user active
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/userinfo");
      const data = await res.json();
      setUsers(data); // API chỉ trả user active (TrangThai = 1)
    } catch (err) {
      console.log("Lỗi API:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) =>
    u.HoTen.toLowerCase().includes(search.toLowerCase())
  );

  // Xóa (soft delete) → update state ngay
  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/userinfo/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Xóa thất bại!");

      setUsers(users.filter((u) => u.IdUser !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Khi đóng form Add/Edit
  const handleCloseForm = (updatedUser?: User, formMode?: "add" | "edit") => {
    setShowForm(false);
    if (!updatedUser) return;

    if (formMode === "add") setUsers([...users, updatedUser]);
    if (formMode === "edit")
      setUsers(
        users.map((u) =>
          u.IdUser === updatedUser.IdUser ? updatedUser : u
        )
      );
  };

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>Quản Lý Khách Hàng</h2>
        <div>
          <input
            type="text"
            placeholder="Tìm theo tên..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.input}
          />
          <button
            className={styles.btn}
            onClick={() => {
              setMode("add");
              setSelected(null);
              setShowForm(true);
            }}
          >
            + Thêm Khách Hàng
          </button>
        </div>
      </div>

      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>SĐT</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.IdUser}>
              <td>{u.IdUser}</td>
              <td>{u.HoTen}</td>
              <td>{u.SoDienThoai}</td>
              <td>{u.Email}</td>
              <td>{u.DiaChi}</td>
              <td>
                <button
                  className={styles.btn}
                  onClick={() => {
                    setMode("edit");
                    setSelected(u);
                    setShowForm(true);
                  }}
                >
                  Sửa
                </button>
                <button
                  className={styles.btn}
                  onClick={() => handleDelete(u.IdUser)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <AddOfUser
              close={handleCloseForm}
              mode={mode}
              data={selected || undefined}
            />
          </div>
        </div>
      )}
    </div>
  );
}