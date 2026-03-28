const db = require("../common/db");
const Restaurant = {};

// Lấy tất cả nhà hàng
Restaurant.getAll = (callback) => {
  const sql = "SELECT * FROM Restaurant";
  db.query(sql, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// Lấy nhà hàng theo ID
Restaurant.getByID = (id, callback) => {
  const sql = "SELECT * FROM Restaurant WHERE IdRestaurant = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// Thêm nhà hàng mới
Restaurant.insert = (data, callback) => {
  const sql = "INSERT INTO Restaurant SET ?";
  db.query(sql, data, (err, res) => {
    if (err) return callback(err);
    callback(null, { IdRestaurant: res.insertId, ...data });
  });
};

// Cập nhật nhà hàng
Restaurant.update = (data, id, callback) => {
  const sql = "UPDATE Restaurant SET ? WHERE IdRestaurant = ?";
  db.query(sql, [data, id], (err) => {
    if (err) return callback(err);
    callback(null, "Update thành công");
  });
};

// Xóa nhà hàng
Restaurant.delete = (id, callback) => {
  const sql = "DELETE FROM Restaurant WHERE IdRestaurant = ?";
  db.query(sql, [id], (err) => {
    if (err) return callback(err);
    callback(null, "Delete thành công");
  });
};

module.exports = Restaurant;
