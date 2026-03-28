const db = require("../common/db");
const Loaitaikhoan = {};

// Lấy tất cả
Loaitaikhoan.getAll = (callback) => {
  const sql = "SELECT * FROM LoaiTaiKhoan";
  db.query(sql, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// Lấy theo ID
Loaitaikhoan.getByID = (id, callback) => {
  const sql = "SELECT * FROM LoaiTaiKhoan WHERE IdLoaiTaiKhoan = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// Thêm mới
Loaitaikhoan.insert = (data, callback) => {
  const sql = "INSERT INTO LoaiTaiKhoan SET ?";
  db.query(sql, data, (err, res) => {
    if (err) return callback(err);
    callback(null, { IdLoaiTaiKhoan: res.insertId, ...data });
  });
};

// Cập nhật
Loaitaikhoan.update = (data, id, callback) => {
  const sql = "UPDATE LoaiTaiKhoan SET ? WHERE IdLoaiTaiKhoan = ?";
  db.query(sql, [data, id], (err) => {
    if (err) return callback(err);
    callback(null, "Update thành công");
  });
};

// Xóa
Loaitaikhoan.delete = (id, callback) => {
  const sql = "DELETE FROM LoaiTaiKhoan WHERE IdLoaiTaiKhoan = ?";
  db.query(sql, [id], (err) => {
    if (err) return callback(err);
    callback(null, "Delete thành công");
  });
};

module.exports = Loaitaikhoan;
