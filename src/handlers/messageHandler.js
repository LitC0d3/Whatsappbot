const { handleCommand } = require("./commandHandler");
const { ensureUser } = require("../services/userService");

async function handleMessage(client, msg) {
  // Auto-registro silencioso para tener el user en contexto (role=user por defecto)
  const phone = msg.from;
  const currentUser = await ensureUser(phone);

  if (!msg.body.startsWith("!")) return;
  const args = msg.body.slice(1).trim().split(/ +/g);
  const command = args.shift().toLowerCase();

  await handleCommand(client, msg, command, args, currentUser);
}

module.exports = { handleMessage };
