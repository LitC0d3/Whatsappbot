const { requireRole } = require("../utils/auth");
const { setRole } = require("../services/userService");

module.exports = {
  name: "setrole",
  description: "Cambiar rol (admin): !setrole <phone> <admin|user>",
  middleware: [requireRole("admin")],
  async execute({ msg, args }) {
    if (args.length !== 2) return msg.reply("Uso: *!setrole <phone> <admin|user>*");
    const [phone, role] = args;
    if (!["admin","user"].includes(role)) return msg.reply("Rol inválido. Usa admin o user.");
    const user = await setRole(phone, role);
    if (!user) return msg.reply("No se encontró al usuario.");
    await msg.reply(`🔁 Rol actualizado: ${user.name || user.phone} → *${role}*`);
  }
};
