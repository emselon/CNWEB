const OrderItems = require("../models/orderitems.model");

// Lấy tất cả
exports.getAll = (req, res) => {
    OrderItems.getAll((err, data) => {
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

    OrderItems.getById(id, (err, data) => {
        if (err) return res.status(500).send(err);

        if (!data) {
            return res.status(404).json({
                message: "Không tìm thấy OrderItem"
            });
        }

        res.send(data);
    });
};

// Thêm
exports.create = (req, res) => {
    const data = req.body;

    if (!data.IdOrder) {
        return res.status(400).json({
            message: "IdOrder không được để trống"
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

    if (!data.Gia || data.Gia <= 0) {
        return res.status(400).json({
            message: "Gia phải lớn hơn 0"
        });
    }

    OrderItems.create(data, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Thêm món vào đơn hàng thành công",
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

    if (!data.SoLuong || data.SoLuong <= 0) {
        return res.status(400).json({
            message: "SoLuong phải lớn hơn 0"
        });
    }

    if (!data.Gia || data.Gia <= 0) {
        return res.status(400).json({
            message: "Gia phải lớn hơn 0"
        });
    }

    OrderItems.update(data, id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Cập nhật OrderItem thành công"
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

    OrderItems.delete(id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Xóa OrderItem thành công"
        });
    });
};