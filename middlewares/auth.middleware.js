const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "SECRET_KEY";

// ✅ Verify token
exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Bạn chưa đăng nhập" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);

    req.user = decoded; // ✅ giữ nguyên structure

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token không hợp lệ" });
  }
};

// ✅ Check role
exports.checkRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Chưa xác thực" });
    }

    // ép kiểu number để chắc chắn
    if (!roles.includes(Number(req.user.role))) {
      return res.status(403).json({
        message: "Không có quyền truy cập",
      });
    }

    next();
  };
};