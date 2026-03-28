const db = require("../common/db");
const Review = {};

// Lấy tất cả đánh giá
Review.getAll = (result) => {
    db.query("SELECT * FROM Review", (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Lấy theo ID
Review.getById = (id, result) => {
    db.query("SELECT * FROM Review WHERE IdReview = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Thêm đánh giá
Review.create = (data, result) => {
    db.query("INSERT INTO Review SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Cập nhật đánh giá
Review.update = (data, id, result) => {
    db.query(
        "UPDATE Review SET ? WHERE IdReview = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Xóa
Review.delete = (id, result) => {
    db.query("DELETE FROM Review WHERE IdReview = ?", id, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

module.exports = Review;