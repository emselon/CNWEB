const express = require("express");
const router = express.Router();
const orderitemsController = require("../controllers/orderitems.controller");

router.get("/", orderitemsController.getAll);

router.get("/:id", orderitemsController.getById);

router.post("/", orderitemsController.create);

router.put("/:id", orderitemsController.update);

router.delete("/:id", orderitemsController.delete);

module.exports = router;