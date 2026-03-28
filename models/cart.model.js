const db = require("../common/db");
const Cart = {};

// Lấy tất cả giỏ hàng
Cart.getAll = (result) => {
    db.query("SELECT * FROM Cart", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
Cart.getById = (id, result) => {
    db.query("SELECT * FROM Cart WHERE IdCart = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Thêm giỏ hàng
Cart.create = (data, result) => {
    db.query("INSERT INTO Cart SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Cập nhật
Cart.update = (data, id, result) => {
    db.query(
        "UPDATE Cart SET ? WHERE IdCart = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Xóa
Cart.delete = (id, result) => {
    db.query("DELETE FROM Cart WHERE IdCart = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = Cart;