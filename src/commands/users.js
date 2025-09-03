const { requireRole } = require("../utils/auth");
const { getAllUsers } = require("../services/userService");

module.exports = {
  name: "users",
  description: "Lista usuarios (admin)",
  middleware: [requireRole("admin")],
  async execute({ msg }) {
    const users = await getAllUsers();
    if (!users.length) return msg.reply("📭 No hay usuarios registrados.");
    const lines = users.map((u, i) => `${i+1}. ${u.name || "Sin nombre"} — ${u.phone} — rol: ${u.role}`);
    await msg.reply("👥 *Usuarios:*\n" + lines.join("\n"));
  }
};
