const Deliveries = require("../models/deliveries.model");

// Lấy tất cả
exports.getAll = (req, res) => {
    Deliveries.getAll((err, data) => {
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

    Deliveries.getById(id, (err, data) => {
        if (err) return res.status(500).send(err);

        if (!data) {
            return res.status(404).json({
                message: "Không tìm thấy thông tin giao hàng"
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

    if (!data.IdShipper) {
        return res.status(400).json({
            message: "IdShipper không được để trống"
        });
    }

    if (!data.TrangThai) {
        return res.status(400).json({
            message: "TrangThai không được để trống"
        });
    }

    Deliveries.create(data, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Tạo giao hàng thành công",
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

    if (!data.TrangThai) {
        return res.status(400).json({
            message: "TrangThai không được để trống"
        });
    }

    Deliveries.update(data, id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Cập nhật giao hàng thành công"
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

    Deliveries.delete(id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Xóa giao hàng thành công"
        });
    });
};