module.exports = {
  name: "help",
  description: "Lista comandos",
  async execute({ msg }) {
    const text = `
📌 *Comandos disponibles*
• !help — Ayuda
• !ping — Ping
• !info — Info del bot
• !register TuNombre — Registrarte

👑 *Solo admin*
• !adduser <phone> <Nombre completo...>
• !users — Lista usuarios
• !setrole <phone> <admin|user>
• !livescore [liga|equipo] — Imagen con resultados (disponible para todos si quieres cambiar, ver abajo)
`;
    await msg.reply(text);
  }
};
