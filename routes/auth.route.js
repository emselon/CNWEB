const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const { verifyToken, checkRole } = require("../middlewares/auth.middleware");

// mapping role theo DB
const ROLE = {
  ADMIN: 1,
  CUSTOMER: 2,
  SHIPPER: 3,
  RESTAURANT: 4
};

// ================= REGISTER / LOGIN =================
router.post("/register", authController.register);
router.post("/login", authController.login);

// ================= ROLE TEST =================

// admin
router.get("/admin/dashboard",
  verifyToken,
  checkRole(ROLE.ADMIN),
  (req, res) => {
    res.json({ message: "Chỉ admin vào được" });
  }
);

// customer
router.post("/order",
  verifyToken,
  checkRole(ROLE.CUSTOMER),
  (req, res) => {
    res.json({ message: "Chỉ khách hàng được tạo đơn" });
  }
);

// shipper
router.put("/delivery",
  verifyToken,
  checkRole(ROLE.SHIPPER),
  (req, res) => {
    res.json({ message: "Chỉ shipper được cập nhật" });
  }
);

// nhiều role
router.get("/manage",
  verifyToken,
  checkRole(ROLE.ADMIN, ROLE.RESTAURANT),
  (req, res) => {
    res.json({ message: "Admin hoặc Restaurant đều vào được" });
  }
);
router.post("/register-admin", authController.registerAdmin);
module.exports = router;