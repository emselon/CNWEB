const Shipper = require("../models/shipper.model");

// Lấy tất cả shipper (chỉ shipper active)
exports.getAll = (req, res) => {
  Shipper.getAll((err, data) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(data);
  });
};

// Lấy shipper theo ID
exports.getById = (req, res) => {
  const id = req.params.id;

  if (!id)
    return res.status(400).json({ message: "ID không hợp lệ" });

  Shipper.getById(id, (err, data) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!data || data.length === 0)
      return res.status(404).json({ message: "Không tìm thấy shipper" });

    res.json(data[0]); // trả object shipper
  });
};

// Thêm shipper
exports.create = (req, res) => {
  const data = req.body;

  // validate
  if (!data.HoTen)
    return res.status(400).json({ message: "HoTen không được để trống" });
  if (!data.BienSoXe)
    return res.status(400).json({ message: "BienSoXe không được để trống" });

  if (data.SoDienThoai) {
    const phoneRegex = /^[0-9]{9,11}$/;
    if (!phoneRegex.test(data.SoDienThoai))
      return res.status(400).json({ message: "Số điện thoại không hợp lệ" });
  }

  // default TrangThai = 1
  data.TrangThai = true;

  Shipper.create(data, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });

    // Lấy shipper vừa thêm
    Shipper.getById(result.insertId, (err2, newShipper) => {
      if (err2) return res.status(500).json({ message: err2.message });

      res.json({
        message: "Thêm shipper thành công",
        data: newShipper[0],
      });
    });
  });
};

// Cập nhật shipper
exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  if (!id)
    return res.status(400).json({ message: "ID không hợp lệ" });
  if (!data.HoTen)
    return res.status(400).json({ message: "HoTen không được để trống" });
  if (!data.BienSoXe)
    return res.status(400).json({ message: "BienSoXe không được để trống" });

  if (data.SoDienThoai) {
    const phoneRegex = /^[0-9]{9,11}$/;
    if (!phoneRegex.test(data.SoDienThoai))
      return res.status(400).json({ message: "Số điện thoại không hợp lệ" });
  }

  Shipper.update(data, id, (err) => {
    if (err) return res.status(500).json({ message: err.message });

    // trả dữ liệu shipper vừa cập nhật
    Shipper.getById(id, (err2, updatedShipper) => {
      if (err2) return res.status(500).json({ message: err2.message });

      res.json({
        message: "Cập nhật shipper thành công",
        data: updatedShipper[0],
      });
    });
  });
};

// Xóa shipper (soft delete)
exports.delete = (req, res) => {  
  const id = req.params.id;

  if (!id) return res.status(400).json({ message: "ID không hợp lệ" });

  Shipper.softDelete(id, (err, result) => {   // ✅ gọi softDelete thay vì delete
    if (err) return res.status(500).send(err);

    res.json({ message: "Xóa shipper thành công (soft delete)" });
  });
};