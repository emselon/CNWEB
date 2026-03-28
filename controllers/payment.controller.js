const Payment = require("../models/payment.model");

// Lấy tất cả
exports.getAll = (req, res) => {
    Payment.getAll((err, data) => {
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

    Payment.getById(id, (err, data) => {
        if (err) return res.status(500).send(err);

        if (!data) {
            return res.status(404).json({
                message: "Không tìm thấy payment"
            });
        }

        res.send(data);
    });
};

// Thêm payment
exports.create = (req, res) => {
    const data = req.body;

    if (!data.IdOrder) {
        return res.status(400).json({
            message: "IdOrder không được để trống"
        });
    }

    if (!data.PhuongThucThanhToan) {
        return res.status(400).json({
            message: "PhuongThucThanhToan không được để trống"
        });
    }

    if (!data.TrangThaiThanhToan) {
        return res.status(400).json({
            message: "TrangThaiThanhToan không được để trống"
        });
    }

    if (!data.SoTien || data.SoTien <= 0) {
        return res.status(400).json({
            message: "SoTien phải lớn hơn 0"
        });
    }

    Payment.create(data, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Thanh toán thành công",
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

    if (!data.TrangThaiThanhToan) {
        return res.status(400).json({
            message: "TrangThaiThanhToan không được để trống"
        });
    }

    Payment.update(data, id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Cập nhật payment thành công"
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

    Payment.delete(id, (err, result) => {
        if (err) return res.status(500).send(err);

        res.send({
            message: "Xóa payment thành công"
        });
    });
};