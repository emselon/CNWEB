"use client";

import { useState } from "react";
import styles from "../admin.module.css";

type Product = {
  id: number;
  name: string;
  restaurant: string;
  category: string;
  price: number;
  stock: number;
  sold: number;
  status: string;
};

export default function Products() {
  const [search, setSearch] = useState("");

  const products: Product[] = [
    {
      id: 1,
      name: "Cơm tấm sườn",
      restaurant: "HUSA Food Quận 1",
      category: "Cơm",
      price: 45000,
      stock: 120,
      sold: 300,
      status: "Đang bán",
    },
    {
      id: 2,
      name: "Mì cay hải sản",
      restaurant: "HUSA Food Quận 3",
      category: "Mì",
      price: 60000,
      stock: 80,
      sold: 150,
      status: "Đang bán",
    },
    {
      id: 3,
      name: "Trà sữa trân châu",
      restaurant: "HUSA Drink",
      category: "Đồ uống",
      price: 35000,
      stock: 200,
      sold: 500,
      status: "Đang bán",
    },
  ];

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>Quản Lý Sản Phẩm</h2>

        <button className={styles.btn}>
          <i className="fas fa-plus"></i> Thêm Sản Phẩm
        </button>
      </div>

      {/* Search */}
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className={styles.btn}>
          <i className="fas fa-search"></i> Tìm
        </button>
      </div>

      {/* Table */}
      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Hình Ảnh</th>
            <th>Tên Món</th>
            <th>Nhà Hàng</th>
            <th>Danh Mục</th>
            <th>Đơn Giá</th>
            <th>Số Lượng</th>
            <th>Đã Bán</th>
            <th>Trạng Thái</th>
            <th>Thao Tác</th>
          </tr>
        </thead>

        <tbody>
          {products
            .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
            .map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      background: "#ddd",
                      borderRadius: 5,
                    }}
                  />
                </td>
                <td>{p.name}</td>
                <td>{p.restaurant}</td>
                <td>{p.category}</td>
                <td>{p.price.toLocaleString("vi-VN")} VNĐ</td>{" "}
                <td>{p.stock}</td>
                <td>{p.sold}</td>
                <td>
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    {p.status}
                  </span>
                </td>
                <td className={styles.actionButtons}>
                  <button className={styles.btnEdit}>
                    <i className="fas fa-edit"></i>
                  </button>

                  <button className={styles.btnDelete}>
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
