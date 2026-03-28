const Category = require("../models/category.model");

// Lấy tất cả
exports.getAll = (req, res) => {
  Category.getAll((err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
};

// Lấy theo id
exports.getById = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  Category.getById(id, (err, data) => {
    if (err) return res.status(500).send(err);

    if (!data) {
      return res.status(404).json({
        message: "Không tìm thấy category"
      });
    }

    res.send(data);
  });
};

// Thêm category
exports.create = (req, res) => {
  const data = req.body;

  if (!data.TenCategory) {
    return res.status(400).json({
      message: "TenCategory không được để trống"
    });
  }

  Category.create(data, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Thêm category thành công",
      data: result
    });
  });
};

// Cập nhật category
exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  if (!data.TenCategory) {
    return res.status(400).json({
      message: "TenCategory không được để trống"
    });
  }

  Category.update(data, id, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Cập nhật category thành công"
    });
  });
};

// Xóa category
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  Category.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Xóa category thành công"
    });
  });
};