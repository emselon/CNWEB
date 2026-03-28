"use client";

import { useState } from "react";
import styles from "../admin.module.css";

export default function EditOfMenu({
  data,
  close,
  reload,
  categories,
  restaurants,
}: any) {
  const [formData, setFormData] = useState({ ...data });

  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/api/menuitem/${data.IdMenuItem}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    reload();
    close();
  };

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <h3>Sửa món</h3>

        <input
          value={formData.TenMon}
          onChange={(e) =>
            setFormData({ ...formData, TenMon: e.target.value })
          }
        />

        <input
          type="number"
          value={formData.Gia}
          onChange={(e) =>
            setFormData({ ...formData, Gia: e.target.value })
          }
        />

        <input
          value={formData.HinhAnh}
          onChange={(e) =>
            setFormData({ ...formData, HinhAnh: e.target.value })
          }
        />

        <textarea
          value={formData.MoTa}
          onChange={(e) =>
            setFormData({ ...formData, MoTa: e.target.value })
          }
        />

        <select
          value={formData.IdCategory}
          onChange={(e) =>
            setFormData({ ...formData, IdCategory: e.target.value })
          }
        >
          {categories.map((c: any) => (
            <option key={c.IdCategory} value={c.IdCategory}>
              {c.TenCategory}
            </option>
          ))}
        </select>

        <select
          value={formData.IdRestaurant}
          onChange={(e) =>
            setFormData({ ...formData, IdRestaurant: e.target.value })
          }
        >
          {restaurants.map((r: any) => (
            <option key={r.IdRestaurant} value={r.IdRestaurant}>
              {r.TenRestaurant}
            </option>
          ))}
        </select>

        <div className={styles.actions}>
          <button onClick={handleUpdate}>Cập nhật</button>
          <button onClick={close}>Hủy</button>
        </div>
      </div>
    </div>
  );
}