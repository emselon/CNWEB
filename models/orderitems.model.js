const db = require("../common/db");
const OrderItems = {};

// Lấy tất cả
OrderItems.getAll = (result) => {
    db.query("SELECT * FROM OrderItems", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
OrderItems.getById = (id, result) => {
    db.query("SELECT * FROM OrderItems WHERE IdOrderItem = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Thêm món vào đơn hàng
OrderItems.create = (data, result) => {
    db.query("INSERT INTO OrderItems SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Cập nhật
OrderItems.update = (data, id, result) => {
    db.query(
        "UPDATE OrderItems SET ? WHERE IdOrderItem = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Xóa
OrderItems.delete = (id, result) => {
    db.query("DELETE FROM OrderItems WHERE IdOrderItem = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = OrderItems;