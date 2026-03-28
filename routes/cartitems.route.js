const express = require("express");
const router = express.Router();
const cartitemsController = require("../controllers/cartitems.controller");

router.get("/", cartitemsController.getAll);

router.get("/:id", cartitemsController.getById);

router.post("/", cartitemsController.create);

router.put("/:id", cartitemsController.update);

router.delete("/:id", cartitemsController.delete);

module.exports = router;