const db = require("../common/db");
const TaiKhoan = {};

// Lấy tất cả tài khoản (KHÔNG trả mật khẩu)
TaiKhoan.getAll = (result) => {
    db.query(
        `SELECT 
            IdTaiKhoan,
            TenDangNhap,
            IdLoaiTaiKhoan,
            IdUser,
            IdShipper,
            IdRestaurant,
            TrangThai
        FROM TaiKhoan`,
        (err, res) => {
            if (err) {
                result(err, null);
            } else {
                result(null, res);
            }
        }
    );
};

// Lấy theo ID (KHÔNG trả mật khẩu)
TaiKhoan.getById = (id, result) => {
    db.query(
        `SELECT 
            IdTaiKhoan,
            TenDangNhap,
            IdLoaiTaiKhoan,
            IdUser,
            IdShipper,
            IdRestaurant,
            TrangThai
        FROM TaiKhoan
        WHERE IdTaiKhoan = ?`,
        [id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Thêm tài khoản (vẫn insert bình thường)
TaiKhoan.create = (data, result) => {
    db.query("INSERT INTO TaiKhoan SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// Update
TaiKhoan.update = (data, id, result) => {
    db.query(
        "UPDATE TaiKhoan SET ? WHERE IdTaiKhoan = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// Delete
exports.delete = (id, callback) => {
    const sql = "DELETE FROM TaiKhoan WHERE IdTaiKhoan = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, result); // 👈 QUAN TRỌNG
    });
};

module.exports = TaiKhoan;