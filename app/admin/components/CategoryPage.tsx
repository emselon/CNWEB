"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import AddOfCategory from "./AddOfCategory";

interface CategoryType {
  IdCategory: number;
  TenCategory: string;
}

export default function Category() {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [selected, setSelected] = useState<CategoryType | null>(null);

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/category");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.log("Lỗi API:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa không?")) return;

    try {
      await fetch(`http://localhost:5000/api/category/${id}`, {
        method: "DELETE",
      });
      fetchCategories();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 FILTER SEARCH
  const filteredCategories = categories.filter((c) =>
    c.TenCategory.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* HEADER */}
      <div className={styles.sectionHeader}>
        <h2>Quản Lý Category</h2>

        <div style={{ display: "flex", gap: 10 }}>
          {/* SEARCH */}
          <input
            type="text"
            placeholder="🔍 Tìm category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />

          <button
            className={styles.btn}
            onClick={() => {
              setMode("add");
              setSelected(null);
              setShowForm(true);
            }}
          >
            + Thêm
          </button>
        </div>
      </div>

      {/* TABLE */}
      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên Category</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {filteredCategories.map((c) => (
            <tr key={c.IdCategory}>
              <td>{c.IdCategory}</td>
              <td>{c.TenCategory}</td>

              <td>
                <button
                  className={styles.btn}
                  onClick={() => {
                    setMode("edit");
                    setSelected(c);
                    setShowForm(true);
                  }}
                >
                  Sửa
                </button>

                <button
                  className={styles.btnDanger}
                  onClick={() => handleDelete(c.IdCategory)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}

          {/* EMPTY STATE */}
          {filteredCategories.length === 0 && (
            <tr>
              <td colSpan={3} style={{ textAlign: "center", padding: 20 }}>
                Không tìm thấy dữ liệu 😢
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* MODAL */}
      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <AddOfCategory
              close={() => {
                setShowForm(false);
                fetchCategories();
              }}
              mode={mode}
              data={selected}
            />
          </div>
        </div>
      )}
    </div>
  );
}