const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const auth = require("../middlewares/auth");

const router = express.Router();

// GET /api/users  (admin)
router.get("/", auth("admin"), async (_req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
});

// GET /api/users/:id  (admin ou o próprio usuário)
router.get("/:id", auth(), async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== "admin" && req.user.id !== id) return res.status(403).json({ msg: "Sem permissão" });
  const user = await User.findById(id).select("-password");
  if (!user) return res.status(404).json({ msg: "Não encontrado" });
  res.json(user);
});

// PUT /api/users/:id  (admin ou o próprio; role só admin)
router.put("/:id", auth(), async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;

  if (req.user.role !== "admin" && req.user.id !== id) return res.status(403).json({ msg: "Sem permissão" });

  const update = {};
  if (name) update.name = name;
  if (email) update.email = email;
  if (password) update.password = await bcrypt.hash(password, 10);
  if (role && req.user.role === "admin") update.role = role;

  const user = await User.findByIdAndUpdate(id, update, { new: true }).select("-password");
  if (!user) return res.status(404).json({ msg: "Não encontrado" });
  res.json(user);
});

// DELETE /api/users/:id  (admin)
router.delete("/:id", auth("admin"), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
