const db = require("../common/db");
const Deliveries = {};

// Lấy tất cả
Deliveries.getAll = (result) => {
    db.query("SELECT * FROM Deliveries", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
Deliveries.getById = (id, result) => {
    db.query("SELECT * FROM Deliveries WHERE IdDelivery = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Thêm giao hàng
Deliveries.create = (data, result) => {
    db.query("INSERT INTO Deliveries SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Cập nhật
Deliveries.update = (data, id, result) => {
    db.query(
        "UPDATE Deliveries SET ? WHERE IdDelivery = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Xóa
Deliveries.delete = (id, result) => {
    db.query("DELETE FROM Deliveries WHERE IdDelivery = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = Deliveries;