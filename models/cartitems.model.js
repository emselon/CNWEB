const db = require("../common/db");
const CartItems = {};

// Lấy tất cả
CartItems.getAll = (result) => {
    db.query("SELECT * FROM CartItems", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
CartItems.getById = (id, result) => {
    db.query("SELECT * FROM CartItems WHERE IdCartItem = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Thêm món vào giỏ
CartItems.create = (data, result) => {
    db.query("INSERT INTO CartItems SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Cập nhật số lượng
CartItems.update = (data, id, result) => {
    db.query(
        "UPDATE CartItems SET ? WHERE IdCartItem = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Xóa món khỏi giỏ
CartItems.delete = (id, result) => {
    db.query("DELETE FROM CartItems WHERE IdCartItem = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = CartItems;