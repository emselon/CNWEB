const express = require("express");
const router = express.Router();

const loaitaikhoanController = require("../controllers/loaitaikhoan.controller");

router.get("/", loaitaikhoanController.getAll);
router.get("/:id", loaitaikhoanController.getByID);
router.post("/", loaitaikhoanController.create);
router.put("/:id", loaitaikhoanController.update);
router.delete("/:id", loaitaikhoanController.delete);

module.exports = router;