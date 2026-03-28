const UserInfo = require("../models/userinfo.model");

// Lấy tất cả user active
exports.getAll = (req, res) => {
  UserInfo.getAll((err, data) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(data);
  });
};

// Lấy user theo ID
exports.getById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: "ID không hợp lệ" });

  UserInfo.getById(id, (err, data) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!data || data.TrangThai === 0) return res.status(404).json({ message: "User không tồn tại" });
    res.json(data);
  });
};

// Thêm user
exports.create = (req, res) => {
  const { HoTen, SoDienThoai, Email, DiaChi } = req.body;
  if (!HoTen) return res.status(400).json({ message: "HoTen không được để trống" });

  const data = { HoTen, SoDienThoai, Email, DiaChi, TrangThai: 1 };

  UserInfo.create(data, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Thêm user thành công", data: result });
  });
};

// Cập nhật user
exports.update = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: "ID không hợp lệ" });

  const { HoTen, SoDienThoai, Email, DiaChi } = req.body;
  const data = { HoTen, SoDienThoai, Email, DiaChi };

  UserInfo.update(data, id, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "User không tồn tại" });
    res.json({ message: "Cập nhật user thành công" });
  });
};

// Soft delete user
exports.delete = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: "ID không hợp lệ" });

  UserInfo.delete(id, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "User không tồn tại" });
    res.json({ message: "Xóa user thành công (soft delete)" });
  });
};