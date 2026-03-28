const db = require("../common/db");
const Orders = {};

// Lấy tất cả đơn hàng
Orders.getAll = (result) => {
    db.query("SELECT * FROM Orders", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
Orders.getById = (id, result) => {
    db.query("SELECT * FROM Orders WHERE IdOrder = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Thêm đơn hàng
Orders.create = (data, result) => {
    db.query("INSERT INTO Orders SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Cập nhật trạng thái đơn
Orders.update = (data, id, result) => {
    db.query(
        "UPDATE Orders SET ? WHERE IdOrder = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Xóa đơn hàng
Orders.delete = (id, result) => {
    db.query("DELETE FROM Orders WHERE IdOrder = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = Orders;