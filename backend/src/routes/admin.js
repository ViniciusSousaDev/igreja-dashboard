const express = require("express");
const auth = require("../middlewares/auth");

const router = express.Router();

// GET /api/admin/dashboard (protegida)
router.get("/dashboard", auth("admin"), (req, res) => {
  res.json({ message: "Bem-vindo ao Dashboard do Administrador!" });
});

module.exports = router;
