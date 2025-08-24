const express = require("express");
const authRoutes = require("./auth");
const userRoutes = require("./users");
const adminRoutes = require("./admin");

const router = express.Router();

// Usar rotas
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
