const { startServer } = require("../services/startAternos");

module.exports = {
  name: "startserver",
  description: "Inicia tu servidor de Aternos desde WhatsApp",
  async execute({ client, msg }) {
    try {
      await startServer();
      client.sendMessage(msg.from, "✅ Servidor iniciado correctamente!");
    } catch (err) {
      console.error(err);
      client.sendMessage(msg.from, "❌ Ocurrió un error al iniciar el servidor.");
    }
  },
};
