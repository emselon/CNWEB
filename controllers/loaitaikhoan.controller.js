const Loaitaikhoan = require("../models/loaitaikhoan.model");

// Lấy tất cả
exports.getAll = (req, res) => {
  Loaitaikhoan.getAll((err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
};

// Lấy theo id
exports.getByID = (req, res) => {
  const id = req.params.id;

  // check id
  if (!id) {
    return res.status(400).json({
      message: "ID không được để trống"
    });
  }

  Loaitaikhoan.getByID(id, (err, data) => {
    if (err) return res.status(500).send(err);

    if (!data) {
      return res.status(404).json({
        message: "Không tìm thấy loại tài khoản"
      });
    }

    res.send(data);
  });
};

// Thêm
exports.create = (req, res) => {
  const data = req.body;

  // check rỗng
  if (!data.TenLoaiTaiKhoan) {
    return res.status(400).json({
      message: "TenLoaiTaiKhoan không được để trống"
    });
  }

  Loaitaikhoan.insert(data, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Thêm loại tài khoản thành công",
      data: result
    });
  });
};

// Cập nhật
exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  if (!data.TenLoaiTaiKhoan) {
    return res.status(400).json({
      message: "TenLoaiTaiKhoan không được để trống"
    });
  }

  Loaitaikhoan.update(data, id, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Cập nhật thành công"
    });
  });
};

// Xóa
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  Loaitaikhoan.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Xóa thành công"
    });
  });
};