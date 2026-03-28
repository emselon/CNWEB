const db = require("../common/db");
const Shipper = {};

// Lấy tất cả shipper
Shipper.getAll = (result) => {
  const sql = "SELECT * FROM Shipper WHERE TrangThai = 1";
  db.query(sql, (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Lấy theo id
Shipper.getById = (id, result) => {
  const sql = "SELECT * FROM Shipper WHERE IdShipper = ?";
  db.query(sql, [id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Thêm shipper
Shipper.create = (data, result) => {
  const sql = "INSERT INTO Shipper SET ?";
  db.query(sql, data, (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

// Cập nhật shipper
Shipper.update = (data, id, result) => {
  const sql = "UPDATE Shipper SET ? WHERE IdShipper = ?";
  db.query(sql, [data, id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};


// Soft delete
Shipper.softDelete = (id, result) => {
  const sql = "UPDATE Shipper SET TrangThai = 0 WHERE IdShipper = ?";
  db.query(sql, [id], (err, res) => {
    if (err) result(err, null);
    else result(null, res);
  });
};

module.exports = Shipper;
