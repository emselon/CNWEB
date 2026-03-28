"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import AddOfRestaurant from "./AddOfRestaurant";

export default function Restaurant() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState("add");
  const [selected, setSelected] = useState<any>(null);

  const fetchRestaurants = () => {
    fetch("http://localhost:5000/api/restaurant")
      .then((res) => res.json())
      .then((data) => setRestaurants(data))
      .catch((err) => console.log("Lỗi API:", err));
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>Quản Lý Nhà Hàng</h2>

        <button
          className={styles.btn}
          onClick={() => {
            setMode("add");
            setSelected(null);
            setShowForm(true);
          }}
        >
          + Thêm Nhà Hàng
        </button>
      </div>

      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Địa Chỉ</th>
            <th>SĐT</th>
            <th>Trạng Thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {restaurants.map((r) => (
            <tr key={r.IdRestaurant}>
              <td>{r.IdRestaurant}</td>
              <td>{r.TenRestaurant}</td>
              <td>{r.DiaChi}</td>
              <td>{r.SoDienThoai}</td>
              <td>{r.TrangThai ? "Hoạt động" : "Ngừng"}</td>

              <td>
                <button
                  className={styles.btn}
                  onClick={() => {
                    setMode("edit");
                    setSelected(r);
                    setShowForm(true);
                  }}
                >
                  Sửa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <AddOfRestaurant
              close={() => {
                setShowForm(false);
                fetchRestaurants();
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