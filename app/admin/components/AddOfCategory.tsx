"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";

interface CategoryType {
  IdCategory: number;
  TenCategory: string;
}

interface Props {
  close: () => void;
  mode: "add" | "edit";
  data: CategoryType | null;
}

export default function AddOfCategory({ close, mode, data }: Props) {
  const [tenCategory, setTenCategory] = useState<string>("");

  useEffect(() => {
    if (mode === "edit" && data) {
      setTenCategory(data.TenCategory);
    }
  }, [mode, data]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      TenCategory: tenCategory,
    };

    try {
      if (mode === "add") {
        await fetch("http://localhost:5000/api/category", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      } else if (data) {
        await fetch(
          `http://localhost:5000/api/category/${data.IdCategory}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );
      }

      close();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{mode === "add" ? "Thêm Category" : "Sửa Category"}</h3>

      <input
        type="text"
        placeholder="Tên Category"
        value={tenCategory}
        onChange={(e) => setTenCategory(e.target.value)}
        required
      />

      <div className={styles.formActions}>
        <button type="submit" className={styles.btn}>
          Lưu
        </button>

        <button type="button" onClick={close} className={styles.btnCancel}>
          Hủy
        </button>
      </div>
    </form>
  );
}