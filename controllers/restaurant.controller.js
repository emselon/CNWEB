const Restaurant = require("../models/restaurant.model");

// Lấy tất cả
exports.getAll = (req, res) => {
  Restaurant.getAll((err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
};

// Lấy theo ID
exports.getByID = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  Restaurant.getByID(id, (err, data) => {
    if (err) {
      return res.status(500).send({
        message: "Lỗi khi lấy Restaurant"
      });
    }

    if (!data) {
      return res.status(404).json({
        message: "Không tìm thấy Restaurant"
      });
    }

    res.send(data);
  });
};

// Thêm mới
exports.create = (req, res) => {
  const data = req.body;

  // check rỗng
  if (!data.TenRestaurant) {
    return res.status(400).json({
      message: "TenRestaurant không được để trống"
    });
  }

  if (!data.DiaChi) {
    return res.status(400).json({
      message: "DiaChi không được để trống"
    });
  }

  // check số điện thoại
  if (data.SoDienThoai) {
    const phoneRegex = /^[0-9]{9,11}$/;

    if (!phoneRegex.test(data.SoDienThoai)) {
      return res.status(400).json({
        message: "Số điện thoại không hợp lệ"
      });
    }
  }

  Restaurant.insert(data, (err, result) => {
    if (err) {
      return res.status(500).send({
        message: "Lỗi khi thêm Restaurant"
      });
    }

    res.send({
      message: "Thêm Restaurant thành công",
      data: result
    });
  });
};

// Update
exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  if (!data.TenRestaurant) {
    return res.status(400).json({
      message: "TenRestaurant không được để trống"
    });
  }

  if (!data.DiaChi) {
    return res.status(400).json({
      message: "DiaChi không được để trống"
    });
  }

  if (data.SoDienThoai) {
    const phoneRegex = /^[0-9]{9,11}$/;

    if (!phoneRegex.test(data.SoDienThoai)) {
      return res.status(400).json({
        message: "Số điện thoại không hợp lệ"
      });
    }
  }

  Restaurant.update(data, id, (err, result) => {
    if (err) {
      return res.status(500).send({
        message: "Lỗi khi cập nhật"
      });
    }

    res.send({
      message: "Cập nhật Restaurant thành công"
    });
  });
};

// Delete
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      message: "ID không hợp lệ"
    });
  }

  Restaurant.delete(id, (err, result) => {
    if (err) {
      return res.status(500).send({
        message: "Lỗi khi xóa"
      });
    }

    res.send({
      message: "Xóa Restaurant thành công"
    });
  });
};