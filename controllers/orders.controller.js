const Orders = require("../models/orders.model");

// Lấy tất cả
exports.getAll = (req, res) => {
    Orders.getAll((err, data) => {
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

    Orders.getById(id, (err, data) => {
        if (err) return res.status(500).send(err);

        if (!data) {
            return res.status(404).json({
                message: "Không tìm thấy đơn hàng"
            });
        }

        res.send(data);
    });
};

// Tạo đơn hàng
exports.create = (req, res) => {
    const data = req.body;

    if (!data.IdUser) {
        return res.status(400).json({
            message: "IdUser không được để trống"
        });
    }

    if (!data.TongTien || data.TongTien <= 0) {
        return res.status(400).json({
            message: "TongTien phải lớn hơn 0"
        });
    }

    if (!data.DiaChiGiao) {
        return res.status(400).json({
            message: "DiaChiGiao không được để trống"
        });
    }

    if (!data.TrangThai) {
        return res.status(400).json({
            message: "TrangThai không được để trống"
        });
    }

    Orders.create(data, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Tạo đơn hàng thành công",
            data: result
        });
    });
};

// Cập nhật trạng thái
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

    Orders.update(data, id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Cập nhật đơn hàng thành công"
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

    Orders.delete(id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Xóa đơn hàng thành công"
        });
    });
};