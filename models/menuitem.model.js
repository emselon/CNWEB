const db = require("../common/db");
const MenuItem = {};

// ================= GET ALL =================
MenuItem.getAll = (result) => {
    db.query(
        `SELECT m.*, r.TenRestaurant, c.TenCategory
         FROM MenuItem m
         JOIN Restaurant r ON m.IdRestaurant = r.IdRestaurant
         JOIN Category c ON m.IdCategory = c.IdCategory
         WHERE m.TrangThai = 1`,
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// ================= GET BY ID =================
MenuItem.getById = (id, result) => {
    db.query(
        "SELECT * FROM MenuItem WHERE IdMenuItem = ?",
        id,
        (err, res) => {
            if (err) result(err, null);
            else result(null, res[0]);
        }
    );
};

// ================= CREATE =================
MenuItem.create = (data, result) => {
    db.query("INSERT INTO MenuItem SET ?", data, (err, res) => {
        if (err) result(err, null);
        else result(null, res);
    });
};

// ================= UPDATE =================
MenuItem.update = (data, id, result) => {
    db.query(
        "UPDATE MenuItem SET ? WHERE IdMenuItem = ?",
        [data, id],
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

// ================= DELETE (SOFT) =================
MenuItem.delete = (id, result) => {
    db.query(
        "UPDATE MenuItem SET TrangThai = 0 WHERE IdMenuItem = ?",
        id,
        (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        }
    );
};

module.exports = MenuItem;