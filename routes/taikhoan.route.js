const express = require("express");
const router = express.Router();
const controller = require("../controllers/taikhoan.controller");
const { verifyToken, checkRole } = require("../middlewares/auth.middleware");

const ROLE = {
  ADMIN: 1,
  CUSTOMER: 2,
  SHIPPER: 3,
  RESTAURANT: 4,
};

// 🔥 đặt trước
router.put("/toggle/:id", verifyToken, checkRole(ROLE.ADMIN), controller.toggleStatus);

router.get("/", verifyToken, controller.getAll);
router.get("/:id", verifyToken, controller.getById);

router.post("/", verifyToken, checkRole(ROLE.ADMIN), controller.create);
router.put("/:id", verifyToken, checkRole(ROLE.ADMIN), controller.update);
router.delete("/:id", verifyToken, checkRole(ROLE.ADMIN), controller.delete);

module.exports = router;