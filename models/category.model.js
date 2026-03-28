const db = require("../common/db");
const Category = {};

// Lấy tất cả
Category.getAll = (result) => {
  const sql = "SELECT * FROM Category";
  db.query(sql, (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Lấy theo id
Category.getById = (id, result) => {
  const sql = "SELECT * FROM Category WHERE IdCategory = ?";
  db.query(sql, [id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Thêm category
Category.create = (data, result) => {
  const sql = "INSERT INTO Category SET ?";
  db.query(sql, data, (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Cập nhật category
Category.update = (data, id, result) => {
  const sql = "UPDATE Category SET ? WHERE IdCategory = ?";
  db.query(sql, [data, id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Xóa category
Category.delete = (id, result) => {
  const sql = "DELETE FROM Category WHERE IdCategory = ?";
  db.query(sql, [id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

module.exports = Category;