"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import AddOfMenu from "./AddOfMenu";
import EditOfMenu from "./EditOfMenu";

export default function Menu() {
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const [categories, setCategories] = useState<any[]>([]);
  const [restaurants, setRestaurants] = useState<any[]>([]);

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/menuitem");
      const data = await res.json();
      setData(data);
    } catch (err) {
      console.log("Lỗi fetch menu:", err);
    }
  };

  const fetchCategory = async () => {
    const res = await fetch("http://localhost:5000/api/category");
    setCategories(await res.json());
  };

  const fetchRestaurant = async () => {
    const res = await fetch("http://localhost:5000/api/restaurant");
    setRestaurants(await res.json());
  };

  useEffect(() => {
    fetchData();
    fetchCategory();
    fetchRestaurant();
  }, []);

  // ================= DELETE =================
  const handleDelete = async (id: number) => {
    if (!confirm("Xóa món này?")) return;

    try {
      await fetch(`http://localhost:5000/api/menuitem/${id}`, {
        method: "DELETE",
      });

      alert("Xóa thành công");
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= SEARCH =================
  const filteredData = data.filter((item) =>
    item.TenMon?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>🍔 Quản lý Menu</h2>

        <div style={{ display: "flex", gap: 10 }}>
          <input
            className={styles.searchInput}
            placeholder="🔍 Tìm món..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className={styles.btn} onClick={() => setShowAdd(true)}>
            + Thêm
          </button>
        </div>
      </div>

      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>Ảnh</th>
            <th>Tên món</th>
            <th>Giá</th>
            <th>Quán</th>
            <th>Category</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item.IdMenuItem}>
              <td>
                <img
                  src={
                    item.HinhAnh
                      ? `http://localhost:5000/uploads/${item.HinhAnh}`
                      : "https://via.placeholder.com/50"
                  }
                  alt={item.TenMon}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
              </td>

              <td>{item.TenMon}</td>
              <td>{Number(item.Gia).toLocaleString("vi-VN")} đ</td>
              <td>{item.TenRestaurant}</td>
              <td>{item.TenCategory}</td>

              <td>
                <button
                  className={styles.btn}
                  onClick={() => {
                    setSelected(item);
                    setShowEdit(true);
                  }}
                >
                  Sửa
                </button>

                <button
                  className={styles.btnDanger}
                  onClick={() => handleDelete(item.IdMenuItem)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}

          {filteredData.length === 0 && (
            <tr>
              <td colSpan={6} style={{ textAlign: "center", padding: 20 }}>
                Không có dữ liệu 😢
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showAdd && (
       <AddOfMenu
  close={() => setShowAdd(false)}
  reload={fetchData} // 👈 thêm dòng này
  categories={categories}
  restaurants={restaurants}
/>
      )}

      {showEdit && (
        <EditOfMenu
          data={selected}
          close={() => setShowEdit(false)}
          reload={fetchData}
          categories={categories}
          restaurants={restaurants}
        />
      )}
    </div>
  );
}
