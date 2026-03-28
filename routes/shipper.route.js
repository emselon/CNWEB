const express = require("express");
const router = express.Router();
const shipperController = require("../controllers/shipper.controller");

router.get("/", shipperController.getAll);
router.get("/:id", shipperController.getById);
router.post("/", shipperController.create);
router.put("/:id", shipperController.update);
router.delete("/:id", shipperController.delete);

module.exports = router;