const express = require("express");
const router = express.Router();
const menuitemController = require("../controllers/menuitem.controller");
const upload = require("../middlewares/upload");
router.get("/", menuitemController.getAll);

router.get("/:id", menuitemController.getById);

router.post("/", upload.single("image"), menuitemController.create);

router.put("/:id", menuitemController.update);

router.delete("/:id", menuitemController.delete);


module.exports = router;
