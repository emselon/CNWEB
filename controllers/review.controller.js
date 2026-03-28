const Review = require("../models/review.model");

// Lấy tất cả
exports.getAll = (req, res) => {
  Review.getAll((err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
};

// Lấy theo ID
exports.getById = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ",
    });
  }

  Review.getById(id, (err, data) => {
    if (err) return res.status(500).send(err);

    if (!data) {
      return res.status(404).json({
        message: "Không tìm thấy đánh giá",
      });
    }

    res.send(data);
  });
};

// Thêm đánh giá
exports.create = (req, res) => {
  const data = req.body;

  if (!data.IdUser) {
    return res.status(400).json({
      message: "IdUser không được để trống",
    });
  }

  if (!data.IdRestaurant) {
    return res.status(400).json({
      message: "IdRestaurant không được để trống",
    });
  }

  if (!data.Rating || data.Rating < 1 || data.Rating > 5) {
    return res.status(400).json({
      message: "Rating phải từ 1 đến 5",
    });
  }

  Review.create(data, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Thêm đánh giá thành công",
      data: result,
    });
  });
};

// Cập nhật
exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ",
    });
  }

  if (!data.Rating || data.Rating < 1 || data.Rating > 5) {
    return res.status(400).json({
      message: "Rating phải từ 1 đến 5",
    });
  }

  Review.update(data, id, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Cập nhật đánh giá thành công",
    });
  });
};

// Xóa
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ",
    });
  }

  Review.delete(id, (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({
      message: "Xóa đánh giá thành công",
    });
  });
};
