const db = require("../common/db");

const Payment = (payment) => {
    this.IdOrder = payment.IdOrder;
    this.PhuongThucThanhToan = payment.PhuongThucThanhToan;
    this.TrangThaiThanhToan = payment.TrangThaiThanhToan;
    this.SoTien = payment.SoTien;
};

// Lấy tất cả
Payment.getAll = (result) => {
    db.query("SELECT * FROM Payment", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
Payment.getById = (id, result) => {
    db.query("SELECT * FROM Payment WHERE IdPayment = ?", [id], (err, res) => {
        if (err) result(err, null);
        else result(null, res[0]);
    });
};

// Thêm
Payment.create = (data, result) => {
    db.query("INSERT INTO Payment SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, { IdPayment: res.insertId, ...data });
    });
};

// Update
Payment.update = (data, id, result) => {
    db.query(
        "UPDATE Payment SET ? WHERE IdPayment = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Delete
Payment.delete = (id, result) => {
    db.query("DELETE FROM Payment WHERE IdPayment = ?", [id], (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = Payment;