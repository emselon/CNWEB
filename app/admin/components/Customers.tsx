"use client";

import styles from "../admin.module.css";

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  orders: number;
  totalSpent: number;
  status: string;
  createdAt: string;
};

export default function Customers() {
  const customers: Customer[] = [
    {
      id: 1,
      name: "Nguyễn Văn A",
      email: "[a@gmail.com](mailto:a@gmail.com)",
      phone: "0901111111",
      address: "Quận 1, TP.HCM",
      orders: 12,
      totalSpent: 850000,
      status: "Hoạt động",
      createdAt: "12/03/2025",
    },
    {
      id: 2,
      name: "Trần Văn B",
      email: "[b@gmail.com](mailto:b@gmail.com)",
      phone: "0902222222",
      address: "Quận 3, TP.HCM",
      orders: 5,
      totalSpent: 320000,
      status: "Hoạt động",
      createdAt: "25/04/2025",
    },
  ];

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>Quản Lý Khách Hàng</h2>
      </div>

      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>SĐT</th>
            <th>Địa Chỉ</th>
            <th>Số Đơn</th>
            <th>Tổng Chi</th>
            <th>Trạng Thái</th>
            <th>Ngày ĐK</th>
            <th>Thao Tác</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.address}</td>
              <td>{c.orders}</td>
              <td>{c.totalSpent.toLocaleString("vi-VN")} VNĐ</td>
              <td>
                <span style={{ color: "green", fontWeight: "bold" }}>
                  {c.status}
                </span>
              </td>

              <td>{c.createdAt}</td>

              <td className={styles.actionButtons}>
                <button className={styles.btnEdit}>Sửa</button>
                <button className={styles.btnDelete}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
