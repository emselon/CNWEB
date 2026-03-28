const MenuItem = require("../models/menuitem.model");
const db = require("../common/db");

// ================= GET ALL =================
exports.getAll = (req, res) => {
  MenuItem.getAll((err, data) => {
    if (err) return res.status(500).json({ message: err });
    res.json(data);
  });
};

// ================= GET BY ID =================
exports.getById = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  MenuItem.getById(id, (err, data) => {
    if (err) return res.status(500).json({ message: err });

    if (!data) {
      return res.status(404).json({ message: "Không tìm thấy món ăn" });
    }

    res.json(data);
  });
};

// ================= CREATE =================
exports.create = (req, res) => {
  const { TenMon, Gia, IdCategory, IdRestaurant, MoTa } = req.body;

  const HinhAnh = req.file
    ? req.file.filename // chỉ lưu filename thôi, frontend ghép URL
    : null;

  const sql = `
    INSERT INTO MenuItem 
    (TenMon, Gia, IdCategory, IdRestaurant, MoTa, HinhAnh)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [TenMon, Gia, IdCategory, IdRestaurant, MoTa, HinhAnh],
    (err, result) => {
      if (err) return res.status(500).send(err);

      // Lấy ID vừa thêm
      const newDish = {
        IdMenuItem: result.insertId,
        TenMon,
        Gia,
        IdCategory,
        IdRestaurant,
        MoTa,
        HinhAnh,
      };

      res.json(newDish); // trả về object mới
    },
  );
};
// ================= UPDATE =================
exports.update = (req, res) => {
  const id = req.params.id;
  const { TenMon, Gia, IdRestaurant, IdCategory, HinhAnh, MoTa } = req.body;

  if (!id) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  if (!TenMon) {
    return res.status(400).json({ message: "TenMon không được để trống" });
  }

  if (!Gia || Gia <= 0) {
    return res.status(400).json({ message: "Gia phải lớn hơn 0" });
  }

  const data = { TenMon, Gia, IdRestaurant, IdCategory, HinhAnh, MoTa };

  MenuItem.update(data, id, (err) => {
    if (err) return res.status(500).json({ message: err });

    res.json({ message: "Cập nhật món thành công" });
  });
};

// ================= DELETE =================
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "ID không hợp lệ" });
  }

  MenuItem.delete(id, (err) => {
    if (err) return res.status(500).json({ message: err });

    res.json({ message: "Xóa món thành công" });
  });
};
