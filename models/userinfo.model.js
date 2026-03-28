const db = require("../common/db");

const UserInfo = {};

// Lấy tất cả user active
UserInfo.getAll = (result) => {
  const sql = "SELECT * FROM UserInfo WHERE TrangThai = 1";
  db.query(sql, (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Lấy user theo ID (bất kể TrangThai)
UserInfo.getById = (id, result) => {
  const sql = "SELECT * FROM UserInfo WHERE IdUser = ?";
  db.query(sql, [id], (err, res) => {
    if (err) result(err, null);
    else result(null, res[0]);
  });
};

// Thêm user mới
UserInfo.create = (data, result) => {
  data.TrangThai = 1; // mặc định active
  const sql = "INSERT INTO UserInfo SET ?";
  db.query(sql, data, (err, res) => {
    if (err) result(err, null);
    else result(null, { IdUser: res.insertId, ...data });
  });
};

// Cập nhật user
UserInfo.update = (data, id, result) => {
  const sql = "UPDATE UserInfo SET HoTen = ?, SoDienThoai = ?, Email = ?, DiaChi = ? WHERE IdUser = ?";
  const params = [data.HoTen, data.SoDienThoai, data.Email, data.DiaChi, id];
  db.query(sql, params, (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Soft delete user
UserInfo.delete = (id, result) => {
  const sql = "UPDATE UserInfo SET TrangThai = 0 WHERE IdUser = ?";
  db.query(sql, [id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

module.exports = UserInfo;