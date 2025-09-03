const { requireRole } = require("../utils/auth");
const { addUserAdmin } = require("../services/userService");

module.exports = {
  name: "adduser",
  description: "Agregar/actualizar usuario (admin): !adduser <phone> <Nombre...>",
  middleware: [requireRole("admin")],
  async execute({ msg, args }) {
    if (args.length < 2) {
      return msg.reply("Uso: *!adduser <phone> <Nombre...>*");
    }
    const phone = args.shift();
    const name = args.join(" ");
    const user = await addUserAdmin(phone, name, "user");
    await msg.reply(`✅ Usuario guardado: ${user.name} (${user.phone}) — rol: ${user.role}`);
  }
};
