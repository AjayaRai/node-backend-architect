const express = require("express");
const itemController = require("../controllers/item.controller");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(itemController.getItems));
router.get("/:id", asyncHandler(itemController.getItemById));

module.exports = router;
