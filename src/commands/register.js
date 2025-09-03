const { registerUser } = require("../services/userService");

module.exports = {
  name: "register",
  description: "Registro de usuario",
  async execute({ msg, args }) {
    const phone = msg.from;
    const name = args.length ? args.join(" ") : "Usuario";
    const [user, created] = await registerUser(phone, name);
    if (created) return msg.reply(`✅ Registrado como *${name}*`);
    return msg.reply(`ℹ️ Ya estabas registrado como *${user.name}* (rol: ${user.role})`);
  }
};
