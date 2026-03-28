const Cart = require("../models/cart.model");

// Lấy tất cả
exports.getAll = (req, res) => {
    Cart.getAll((err, data) => {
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

    Cart.getById(id, (err, data) => {
        if (err) return res.status(500).send(err);

        if (!data) {
            return res.status(404).json({
                message: "Không tìm thấy giỏ hàng"
            });
        }

        res.send(data);
    });
};

// Thêm giỏ hàng
exports.create = (req, res) => {
    const data = req.body;

    if (!data.IdUser) {
        return res.status(400).json({
            message: "IdUser không được để trống"
        });
    }

    Cart.create(data, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Tạo giỏ hàng thành công",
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

    if (!data.IdUser) {
        return res.status(400).json({
            message: "IdUser không được để trống"
        });
    }

    Cart.update(data, id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Cập nhật giỏ hàng thành công"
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

    Cart.delete(id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Xóa giỏ hàng thành công"
        });
    });
};