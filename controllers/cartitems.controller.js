const CartItems = require("../models/cartitems.model");

// Lấy tất cả
exports.getAll = (req, res) => {
    CartItems.getAll((err, data) => {
        if (err) return res.status(500).send(err);
        res.send(data);
    });
};

// Lấy theo ID
exports.getById = (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({
            message: "ID không hợp lệ"
        });
    }

    CartItems.getById(id, (err, data) => {
        if (err) return res.status(500).send(err);

        if (!data) {
            return res.status(404).json({
                message: "Không tìm thấy món trong giỏ"
            });
        }

        res.send(data);
    });
};

// Thêm món vào giỏ
exports.create = (req, res) => {
    const data = req.body;

    if (!data.IdCart) {
        return res.status(400).json({
            message: "IdCart không được để trống"
        });
    }

    if (!data.IdMenuItem) {
        return res.status(400).json({
            message: "IdMenuItem không được để trống"
        });
    }

    if (!data.SoLuong || data.SoLuong <= 0) {
        return res.status(400).json({
            message: "SoLuong phải lớn hơn 0"
        });
    }

    CartItems.create(data, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Thêm vào giỏ hàng thành công",
            data: result
        });
    });
};

// Cập nhật số lượng
exports.update = (req, res) => {
    const id = req.params.id;
    const data = req.body;

    if (!id) {
        return res.status(400).json({
            message: "ID không hợp lệ"
        });
    }

    if (!data.SoLuong || data.SoLuong <= 0) {
        return res.status(400).json({
            message: "SoLuong phải lớn hơn 0"
        });
    }

    CartItems.update(data, id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Cập nhật số lượng thành công"
        });
    });
};

// Xóa món
exports.delete = (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({
            message: "ID không hợp lệ"
        });
    }

    CartItems.delete(id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Xóa món khỏi giỏ hàng"
        });
    });
};