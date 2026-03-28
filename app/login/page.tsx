"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";
import { login, register } from "../services/auth.service";
import { jwtDecode } from "jwt-decode";

export default function AuthPage() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [TenDangNhap, setTenDangNhap] = useState("");
  const [MatKhau, setMatKhau] = useState("");

  const [HoTen, setHoTen] = useState("");
  const [SoDienThoai, setSoDienThoai] = useState("");
  const [Email, setEmail] = useState("");
  const [DiaChi, setDiaChi] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const data = await login(TenDangNhap, MatKhau);

        // ✅ lưu token
        localStorage.setItem("token", data.token);

        // ✅ decode token
        const user: any = jwtDecode(data.token);
        console.log("USER:", user);

        // ✅ lấy role (mọi trường hợp)
        const roleRaw =
          user?.IdLoaiTaiKhoan || user?.role || user?.Role || user?.roles;

        // ✅ chuẩn hóa role
        const role = String(roleRaw).toLowerCase();

        console.log("ROLE:", role);

        // ✅ redirect chuẩn
        if (role === "1" || role === "admin") {
          router.replace("/admin");
        } else {
          router.replace("/home");
        }
      } else {
        await register({
          TenDangNhap,
          MatKhau,
          HoTen,
          SoDienThoai,
          Email,
          DiaChi,
        });

        alert("Đăng ký thành công!");
        setIsLogin(true);
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Lỗi đăng nhập");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.logo}>🍔 BeFood</div>

        <h2 className={styles.title}>{isLogin ? "Đăng nhập" : "Đăng ký"}</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                placeholder="Họ tên"
                className={styles.input}
                value={HoTen}
                onChange={(e) => setHoTen(e.target.value)}
              />
              <input
                placeholder="SĐT"
                className={styles.input}
                value={SoDienThoai}
                onChange={(e) => setSoDienThoai(e.target.value)}
              />
              <input
                placeholder="Email"
                className={styles.input}
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                placeholder="Địa chỉ"
                className={styles.input}
                value={DiaChi}
                onChange={(e) => setDiaChi(e.target.value)}
              />
            </>
          )}

          <input
            placeholder="Tên đăng nhập"
            className={styles.input}
            value={TenDangNhap}
            onChange={(e) => setTenDangNhap(e.target.value)}
          />

          <input
            type="password"
            placeholder="Mật khẩu"
            className={styles.input}
            value={MatKhau}
            onChange={(e) => setMatKhau(e.target.value)}
          />

          <button type="submit" className={styles.button}>
            {isLogin ? "Đăng nhập" : "Đăng ký"}
          </button>
        </form>

        <p className={styles.switchText}>
          {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className={styles.switchBtn}
          >
            {isLogin ? " Đăng ký" : " Đăng nhập"}
          </span>
        </p>

        <div className={styles.socialLogin}>
          <button
            type="button"
            className={styles.btnGoogle}
            onClick={() => alert("Chức năng đăng ký Google đang demo")}
          >
            📧 Đăng ký với Google
          </button>

          <button
            type="button"
            className={styles.btnPhone}
            onClick={() =>
              alert("Chức năng đăng ký bằng số điện thoại đang demo")
            }
          >
            📱 Đăng ký với SĐT
          </button>
        </div>
      </div>
    </div>
  );
}
