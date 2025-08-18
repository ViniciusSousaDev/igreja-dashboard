const jwt = require("jsonwebtoken");

module.exports = (roles = []) => {
  // aceita string única também
  if (typeof roles === "string") roles = [roles];

  return (req, res, next) => {
    const header = req.header("Authorization") || "";
    const token = header.startsWith("Bearer ") ? header.replace("Bearer ", "") : null;

    if (!token) return res.status(401).json({ msg: "Token ausente" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // { id, role, name }
      if (roles.length && !roles.includes(req.user.role)) {
        return res.status(403).json({ msg: "Sem permissão" });
      }
      next();
    } catch {
      return res.status(401).json({ msg: "Token inválido/expirado" });
    }
  };
};
