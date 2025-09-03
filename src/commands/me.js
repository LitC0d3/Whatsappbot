module.exports = {
  name: "me",
  description: "Muestra tu estado",
  async execute({ msg, currentUser }) {
    await msg.reply(`🙋 Tu rol es: *${currentUser.role}*\nNombre: ${currentUser.name || "Sin nombre"}`);
  }
};
