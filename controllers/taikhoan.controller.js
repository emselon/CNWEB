const TaiKhoan = require("../models/taikhoan.model");
const db = require("../common/db");
const bcrypt = require("bcrypt");

// ================= GET ALL =================
exports.getAll = (req, res) => {
  TaiKhoan.getAll((err, data) => {
    if (err) {
      return res.status(500).json({ message: "Lỗi server", error: err });
    }
    res.json(data);
  });
};

// ================= GET BY ID =================
exports.getById = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  TaiKhoan.getById(id, (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Lỗi server", error: err });
    }

    if (!data) {
      return res.status(404).json({ message: "Không tìm thấy tài khoản" });
    }

    res.json(data);
  });
};

// ================= CREATE (🔥 FIX CHÍNH) =================
exports.create = async (req, res) => {
  const { TenDangNhap, MatKhau, IdLoaiTaiKhoan } = req.body;

  if (!TenDangNhap || !MatKhau || !IdLoaiTaiKhoan) {
    return res.status(400).json({ message: "Thiếu dữ liệu" });
  }

  if (MatKhau.length < 6) {
    return res.status(400).json({
      message: "Mật khẩu phải ít nhất 6 ký tự",
    });
  }

  try {
    // ✅ HASH PASSWORD
    const hashedPassword = await bcrypt.hash(MatKhau, 10);

    const newData = {
      TenDangNhap,
      MatKhau: hashedPassword,
      IdLoaiTaiKhoan,
    };

    TaiKhoan.create(newData, (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Lỗi server",
          error: err,
        });
      }

      res.status(201).json({
        message: "Thêm tài khoản thành công",
        data: result,
      });
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi hash mật khẩu" });
  }
};

// ================= UPDATE =================
exports.update = async (req, res) => {
  const id = req.params.id;
  const { TenDangNhap, MatKhau, IdLoaiTaiKhoan } = req.body;

  if (!id) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  if (!TenDangNhap || !IdLoaiTaiKhoan) {
    return res.status(400).json({ message: "Thiếu dữ liệu" });
  }

  try {
    let updatedData = {
      TenDangNhap,
      IdLoaiTaiKhoan,
    };

    // ✅ nếu có nhập password mới thì hash
    if (MatKhau && MatKhau.length >= 6) {
      const hashedPassword = await bcrypt.hash(MatKhau, 10);
      updatedData.MatKhau = hashedPassword;
    }

    TaiKhoan.update(updatedData, id, (err) => {
      if (err) {
        return res.status(500).json({
          message: "Lỗi server",
          error: err,
        });
      }

      res.json({ message: "Cập nhật thành công" });
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi xử lý mật khẩu" });
  }
};

// ================= DELETE =================
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  TaiKhoan.delete(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi server",
        error: err,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Không tìm thấy tài khoản",
      });
    }

    res.json({ message: "Xóa thành công" });
  });
};

// ================= TOGGLE STATUS =================
exports.toggleStatus = (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE TaiKhoan SET TrangThai = NOT TrangThai WHERE IdTaiKhoan = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Lỗi server", error: err });
      }

      res.json({ message: "Đổi trạng thái thành công" });
    }
  );
};