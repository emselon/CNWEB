const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "123456",
  database: "GiaoHangNhanh",
});

db.connect((err) => {
  if (err) {
    console.log("Kết nối MySQL thất bại");
    console.log(err);
  } else {
    console.log("Kết nối MySQL thành công");
  }
});

module.exports = db;
