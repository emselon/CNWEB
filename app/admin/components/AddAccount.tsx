"use client";

import { useState } from "react";
import styles from "../admin.module.css";

interface Props {
  close: () => void;
  reload: () => void;
}

export default function AddAccount({ close, reload }: Props) {
  const [form, setForm] = useState({
    TenDangNhap: "",
    MatKhau: "",
    IdLoaiTaiKhoan: "2",
  });

  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!form.TenDangNhap || !form.MatKhau) {
      setError("Vui lòng nhập đầy đủ");
      return;
    }

    if (form.MatKhau.length < 6) {
      setError("Mật khẩu ≥ 6 ký tự");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/taikhoan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          IdLoaiTaiKhoan: Number(form.IdLoaiTaiKhoan),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Lỗi thêm");
        return;
      }

      reload();
      close();
    } catch (err) {
      console.error(err);
      setError("Lỗi server");
    }
  };

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <h3>➕ Thêm tài khoản</h3>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          placeholder="Tên đăng nhập"
          value={form.TenDangNhap}
          onChange={(e) =>
            setForm({ ...form, TenDangNhap: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={form.MatKhau}
          onChange={(e) =>
            setForm({ ...form, MatKhau: e.target.value })
          }
        />

        <select
          value={form.IdLoaiTaiKhoan}
          onChange={(e) =>
            setForm({ ...form, IdLoaiTaiKhoan: e.target.value })
          }
        >
          <option value="1">ADMIN</option>
          <option value="2">CUSTOMER</option>
          <option value="3">SHIPPER</option>
          <option value="4">RESTAURANT</option>
        </select>

        <div className={styles.actions}>
          <button onClick={handleSubmit}>Lưu</button>
          <button onClick={close}>Hủy</button>
        </div>
      </div>
    </div>
  );
} 