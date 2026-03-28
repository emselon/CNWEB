"use client";

import { useState } from "react";
import styles from "../admin.module.css";

interface Category {
  IdCategory: number;
  TenCategory: string;
}

interface Restaurant {
  IdRestaurant: number;
  TenRestaurant: string;
}

interface AddOfMenuProps {
  close: () => void;
  reload: () => void; // 👈 đổi từ addToState → reload
  categories: Category[];
  restaurants: Restaurant[];
}

export default function AddOfMenu({
  close,
  reload,
  categories,
  restaurants,
}: AddOfMenuProps) {
  const [formData, setFormData] = useState<{
    TenMon: string;
    Gia: number | string;
    IdCategory: number | string;
    IdRestaurant: number | string;
    HinhAnh: File | null;
    MoTa: string;
  }>({
    TenMon: "",
    Gia: "",
    IdCategory: "",
    IdRestaurant: "",
    HinhAnh: null,
    MoTa: "",
  });

  const [preview, setPreview] = useState<string>("");

  // ================= HANDLE ADD =================
  const handleSubmit = async () => {
    const form = new FormData();

    form.append("TenMon", formData.TenMon);
    form.append("Gia", String(formData.Gia));
    form.append("IdCategory", String(formData.IdCategory));
    form.append("IdRestaurant", String(formData.IdRestaurant));
    form.append("MoTa", formData.MoTa || "");

    if (formData.HinhAnh) {
      form.append("image", formData.HinhAnh);
    }

    try {
      const res = await fetch("http://localhost:5000/api/menuitem", {
        method: "POST",
        body: form,
      });

      if (!res.ok) throw new Error("Lỗi thêm món");

      // ❌ KHÔNG dùng addToState nữa
      // const newDish = await res.json();

      reload(); // 👈 load lại để có TenCategory + TenRestaurant
      close();
    } catch (err) {
      console.error("Lỗi thêm món:", err);
    }
  };

  return (
   <div className={styles.modal}>
  <div className={styles.modalContent}>
    <h3 className={styles.title}>🍔 Thêm món ăn</h3>

    <div className={styles.formGrid}>
      {/* LEFT */}
      <div>
        <label>Tên món</label>
        <input
          value={formData.TenMon}
          onChange={(e) =>
            setFormData({ ...formData, TenMon: e.target.value })
          }
        />

        <label>Giá</label>
        <input
          type="number"
          value={formData.Gia}
          onChange={(e) =>
            setFormData({ ...formData, Gia: e.target.value })
          }
        />

        <label>Category</label>
        <select
          value={formData.IdCategory}
          onChange={(e) =>
            setFormData({ ...formData, IdCategory: e.target.value })
          }
        >
          <option value="">-- Chọn Category --</option>
          {categories.map((c) => (
            <option key={c.IdCategory} value={c.IdCategory}>
              {c.TenCategory}
            </option>
          ))}
        </select>

        <label>Quán</label>
        <select
          value={formData.IdRestaurant}
          onChange={(e) =>
            setFormData({ ...formData, IdRestaurant: e.target.value })
          }
        >
          <option value="">-- Chọn Quán --</option>
          {restaurants.map((r) => (
            <option key={r.IdRestaurant} value={r.IdRestaurant}>
              {r.TenRestaurant}
            </option>
          ))}
        </select>

        <label>Mô tả</label>
        <textarea
          value={formData.MoTa}
          onChange={(e) =>
            setFormData({ ...formData, MoTa: e.target.value })
          }
        />
      </div>

      {/* RIGHT */}
      <div className={styles.imageBox}>
        <label>Ảnh món</label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setFormData({ ...formData, HinhAnh: file });

            if (file) setPreview(URL.createObjectURL(file));
          }}
        />

        {preview && (
          <img src={preview} className={styles.previewImg} />
        )}
      </div>
    </div>

    <div className={styles.actions}>
      <button className={styles.saveBtn} onClick={handleSubmit}>
        💾 Lưu
      </button>
      <button className={styles.cancelBtn} onClick={close}>
        Hủy
      </button>
    </div>
  </div>
</div>
  );
}