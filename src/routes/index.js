const express = require("express");
const userRoutes = require("./user.routes");
const itemRoutes = require("./item.routes");

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

router.use("/users", userRoutes);
router.use("/items", itemRoutes);

module.exports = router;
