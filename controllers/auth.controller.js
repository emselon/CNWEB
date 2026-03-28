const db = require("../common/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SECRET_KEY = process.env.JWT_SECRET || "SECRET_KEY";

// ================= LOGIN =================
exports.login = (req, res) => {
  const { TenDangNhap, MatKhau } = req.body;

  if (!TenDangNhap || !MatKhau) {
    return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
  }

  db.query(
    `SELECT tk.*, ltk.TenLoaiTaiKhoan 
     FROM TaiKhoan tk
     JOIN LoaiTaiKhoan ltk 
     ON tk.IdLoaiTaiKhoan = ltk.IdLoaiTaiKhoan
     WHERE tk.TenDangNhap = ?`,
    [TenDangNhap],
    async (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.length === 0) {
        return res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu" });
      }

      const user = result[0];

      // ❗ CHECK KHÓA TÀI KHOẢN
      if (user.TrangThai === 0) {
        return res.status(403).json({
          message: "Tài khoản đã bị khóa",
        });
      }

      const isMatch = await bcrypt.compare(MatKhau, user.MatKhau);

      if (!isMatch) {
        return res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu" });
      }

      // ✅ TOKEN CHUẨN (ROLE = NUMBER)
      const token = jwt.sign(
        {
          id: user.IdTaiKhoan,
          role: user.IdLoaiTaiKhoan,
        },
        SECRET_KEY,
        { expiresIn: "1d" },
      );

      res.json({
        message: "Đăng nhập thành công",
        token,
        user: {
          id: user.IdTaiKhoan,
          role: user.IdLoaiTaiKhoan,
          roleName: user.TenLoaiTaiKhoan, // để hiển thị
        },
      });
    },
  );
};

// ================= REGISTER =================
exports.register = async (req, res) => {
  const { HoTen, TenDangNhap, MatKhau, Email, SoDienThoai, DiaChi } = req.body;

  if (!HoTen || !TenDangNhap || !MatKhau) {
    return res.status(400).json({ message: "Thiếu thông tin" });
  }

  try {
    const hashedPassword = await bcrypt.hash(MatKhau, 10);

    // Insert vào UserInfo
    db.query(
      "INSERT INTO UserInfo (HoTen, Email, SoDienThoai, DiaChi) VALUES (?, ?, ?, ?)",
      [HoTen, Email, SoDienThoai, DiaChi],
      (err, userResult) => {
        if (err) return res.status(500).json({ message: err.message });

        const IdUser = userResult.insertId;

        // Insert vào TaiKhoan
        db.query(
          "INSERT INTO TaiKhoan (TenDangNhap, MatKhau, IdLoaiTaiKhoan, IdUser) VALUES (?, ?, 2, ?)",
          [TenDangNhap, hashedPassword, IdUser],
          (err, accResult) => {
            if (err) return res.status(500).json({ message: err.message });

            res.status(201).json({ message: "Đăng ký thành công", IdUser });
          },
        );
      },
    );
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.registerAdmin = async (req, res) => {
  const { TenDangNhap, MatKhau } = req.body;

  if (!TenDangNhap || !MatKhau) {
    return res.status(400).json({ message: "Thiếu thông tin" });
  }

  const hashedPassword = await bcrypt.hash(MatKhau, 10);

  db.query(
    "INSERT INTO TaiKhoan (TenDangNhap, MatKhau, IdLoaiTaiKhoan) VALUES (?, ?, 1)",
    [TenDangNhap, hashedPassword], // 1 = ADMIN
    (err, result) => {
      if (err) return res.status(500).send(err);

      res.json({ message: "Tạo admin thành công" });
    },
  );
};
