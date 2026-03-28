const express = require("express");
const router = express.Router();
const deliveriesController = require("../controllers/deliveries.controller");

router.get("/", deliveriesController.getAll);

router.get("/:id", deliveriesController.getById);

router.post("/", deliveriesController.create);

router.put("/:id", deliveriesController.update);

router.delete("/:id", deliveriesController.delete);

module.exports = router;