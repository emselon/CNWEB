const express = require("express");
const router = express.Router();
const userController = require("../controllers/userinfo.controller");

router.get("/", userController.getAll);       // Lấy tất cả user active
router.get("/:id", userController.getById);   // Lấy user theo ID
router.post("/", userController.create);      // Thêm user
router.put("/:id", userController.update);   // Cập nhật user
router.delete("/:id", userController.delete); // Soft delete user

module.exports = router;