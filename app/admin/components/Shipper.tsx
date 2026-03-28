"use client";

import { useEffect, useState } from "react";
import styles from "../admin.module.css";
import AddOfShipper from "./AddOfShipper";
import { getAllShippers } from "../../services/shipper.service";

export default function Shipper() {
  const [shippers, setShippers] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [selected, setSelected] = useState<any>(null);

  const fetchShippers = async () => {
    try {
      const data = await getAllShippers();
      setShippers(data);
    } catch (err) {
      console.log("Lỗi khi lấy danh sách Shipper:", err);
    }
  };

  useEffect(() => {
    fetchShippers();
  }, []);

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>Quản lý Shipper</h2>

        <button
          className={styles.btn}
          onClick={() => {
            setMode("add");
            setSelected(null);
            setShowForm(true);
          }}
        >
          + Thêm Shipper
        </button>
      </div>

      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Số điện thoại</th>
            <th>Biển số xe</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {shippers.map((s) => (
            <tr key={s.IdShipper}>
              <td>{s.IdShipper}</td>
              <td>{s.HoTen}</td>
              <td>{s.SoDienThoai}</td>
              <td>{s.BienSoXe}</td>
              <td>{s.TrangThai ? "Hoạt động" : "Ngừng"}</td>
              <td>
                <button
                  className={styles.btn}
                  onClick={() => {
                    setMode("edit");
                    setSelected(s);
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
            <AddOfShipper
              close={() => {
                setShowForm(false);
                fetchShippers();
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