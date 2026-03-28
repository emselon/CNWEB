"use client";

import { useState, useEffect } from "react";
import styles from "../admin.module.css";
import {
  createShipper,
  updateShipper,
  deleteShipper,
} from "../../services/shipper.service";

type ShipperType = {
  IdShipper: number;
  HoTen: string;
  SoDienThoai: string;
  BienSoXe: string;
  TrangThai: boolean;
};

interface Props {
  close: (refresh?: boolean) => void;
  mode: "add" | "edit";
  data: ShipperType | null;
}

export default function AddOfShipper({ close, mode, data }: Props) {
  const [formData, setFormData] = useState<ShipperType>({
    IdShipper: 0,
    HoTen: "",
    SoDienThoai: "",
    BienSoXe: "",
    TrangThai: true,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "edit" && data) {
      setFormData({
        ...data,
        IdShipper: Number(data.IdShipper),
      });
    }
  }, [mode, data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "TrangThai"
          ? value === "true"
          : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.HoTen.trim()) {
      setError("Vui lòng nhập họ tên");
      return;
    }

    if (!formData.BienSoXe.trim()) {
      setError("Vui lòng nhập biển số xe");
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
      const payload =
        mode === "edit"
          ? formData
          : {
              HoTen: formData.HoTen,
              SoDienThoai: formData.SoDienThoai,
              BienSoXe: formData.BienSoXe,
              TrangThai: formData.TrangThai,
            };

      const result =
        mode === "edit"
          ? await updateShipper(formData.IdShipper, payload)
          : await createShipper(payload);

      alert(result.message);
      close(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Xóa shipper?")) return;
    try {
      const result = await deleteShipper(formData.IdShipper);
      alert(result.message);
      close(true);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.formTitle}>
        {mode === "edit" ? "✏️ Sửa Shipper" : "➕ Thêm Shipper"}
      </h2>

      {error && <p className={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit} className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label>Họ tên</label>
          <input name="HoTen" value={formData.HoTen} onChange={handleChange} />
        </div>

        <div className={styles.formGroup}>
          <label>Số điện thoại</label>
          <input name="SoDienThoai" value={formData.SoDienThoai} onChange={handleChange} />
        </div>

        <div className={styles.formGroup}>
          <label>Biển số xe</label>
          <input name="BienSoXe" value={formData.BienSoXe} onChange={handleChange} />
        </div>

        <div className={styles.formGroup}>
          <label>Trạng thái</label>
          <select name="TrangThai" value={formData.TrangThai.toString()} onChange={handleChange}>
            <option value="true">🟢 Hoạt động</option>
            <option value="false">🔴 Ngừng</option>
          </select>
        </div>

        <div className={styles.formButtons}>
          <button className={styles.btnPrimary}>{mode === "edit" ? "Cập nhật" : "Lưu"}</button>

          {mode === "edit" && (
            <button type="button" className={styles.btnDanger} onClick={handleDelete}>
              🗑 Xóa
            </button>
          )}

          <button type="button" className={styles.btnSecondary} onClick={() => close(false)}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}