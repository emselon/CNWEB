"use client";

import { useState, useEffect } from "react";
import styles from "../admin.module.css";

// ✅ IMPORT SERVICE
import {
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "../../services/restaurant.service";

// ✅ TYPE CHUẨN
type Restaurant = {
  IdRestaurant: number;
  TenRestaurant: string;
  DiaChi: string;
  SoDienThoai: string;
  TrangThai: boolean;
};

export default function AddOfRestaurant({ close, mode, data }: any) {
  const [formData, setFormData] = useState<Restaurant>({
    IdRestaurant: 0, // ✅ number thay vì string
    TenRestaurant: "",
    DiaChi: "",
    SoDienThoai: "",
    TrangThai: true,
  });

  const [error, setError] = useState("");

  // load data khi edit
  useEffect(() => {
    if (mode === "edit" && data) {
      setFormData({
        ...data,
        IdRestaurant: Number(data.IdRestaurant), // ✅ đảm bảo là number
      });
    }
  }, [mode, data]);

  // change input
  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // submit
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    // ✅ VALIDATE
    if (!formData.TenRestaurant.trim()) {
      setError("Vui lòng nhập tên nhà hàng");
      return;
    }

    if (!formData.DiaChi.trim()) {
      setError("Vui lòng nhập địa chỉ");
      return;
    }

    if (formData.SoDienThoai) {
      const phoneRegex = /^[0-9]{9,11}$/;
      if (!phoneRegex.test(formData.SoDienThoai)) {
        setError("Số điện thoại không hợp lệ");
        return;
      }
    }

    try {
      // ✅ KHÔNG gửi Id khi thêm
      const payload =
        mode === "edit"
          ? formData
          : {
              TenRestaurant: formData.TenRestaurant,
              DiaChi: formData.DiaChi,
              SoDienThoai: formData.SoDienThoai,
              TrangThai: formData.TrangThai,
            };

      const result =
        mode === "edit"
          ? await updateRestaurant(formData.IdRestaurant, payload) // ✅ giờ đúng type
          : await createRestaurant(payload);

      alert(result.message);
      close(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  // delete
  const handleDelete = async () => {
    if (!confirm("Xóa nhà hàng?")) return;

    try {
      const result = await deleteRestaurant(formData.IdRestaurant); // ✅ number
      alert(result.message);
      close(true);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.formTitle}>
        {mode === "edit" ? "✏️ Sửa Nhà Hàng" : "➕ Thêm Nhà Hàng"}
      </h2>

      {error && <p className={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit} className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label>Tên nhà hàng</label>
          <input
            type="text"
            name="TenRestaurant"
            value={formData.TenRestaurant}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Địa chỉ</label>
          <input
            type="text"
            name="DiaChi"
            value={formData.DiaChi}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>SĐT</label>
          <input
            type="text"
            name="SoDienThoai"
            value={formData.SoDienThoai}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Trạng thái</label>
          <select
            value={formData.TrangThai.toString()}
            onChange={(e) =>
              setFormData({
                ...formData,
                TrangThai: e.target.value === "true",
              })
            }
          >
            <option value="true">🟢 Hoạt động</option>
            <option value="false">🔴 Ngừng</option>
          </select>
        </div>

        <div className={styles.formButtons}>
          <button className={styles.btnPrimary}>
            {mode === "edit" ? "Cập nhật" : "Lưu"}
          </button>

          {mode === "edit" && (
            <button
              type="button"
              className={styles.btnDanger}
              onClick={handleDelete}
            >
              🗑 Xóa
            </button>
          )}

          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() => close(false)}
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}