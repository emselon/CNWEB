"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";

interface UserForm {
  HoTen: string;
  SoDienThoai: string;
  Email: string;
  DiaChi: string;
}

interface Props {
  close: (updatedUser?: any, mode?: "add" | "edit") => void;
  mode: "add" | "edit";
  data?: any;
}

export default function AddOfUser({ close, mode, data }: Props) {
  const [form, setForm] = useState<UserForm>({
    HoTen: "",
    SoDienThoai: "",
    Email: "",
    DiaChi: "",
  });

  useEffect(() => {
    if (mode === "edit" && data) {
      setForm(data);
    }
  }, [data, mode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const url =
        mode === "add"
          ? "http://localhost:5000/api/userinfo"
          : `http://localhost:5000/api/userinfo/${data.IdUser}`;

      const res = await fetch(url, {
        method: mode === "add" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.message || "Lỗi server");

      alert(result.message);

      // Truyền dữ liệu về parent để cập nhật state ngay
      const updatedUser = mode === "add" ? result.data : { ...data, ...form };
      close(updatedUser, mode);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h3>{mode === "add" ? "Thêm khách hàng" : "Sửa khách hàng"}</h3>

      <input
        name="HoTen"
        placeholder="Họ tên"
        value={form.HoTen}
        onChange={handleChange}
      />

      <input
        name="SoDienThoai"
        placeholder="SĐT"
        value={form.SoDienThoai}
        onChange={handleChange}
      />

      <input
        name="Email"
        placeholder="Email"
        value={form.Email}
        onChange={handleChange}
      />

      <input
        name="DiaChi"
        placeholder="Địa chỉ"
        value={form.DiaChi}
        onChange={handleChange}
      />

      <div>
        <button className={styles.btn} onClick={handleSubmit}>
          {mode === "add" ? "Thêm" : "Cập nhật"}
        </button>
        <button className={styles.btn} onClick={() => close()}>
          Hủy
        </button>
      </div>
    </div>
  );
}