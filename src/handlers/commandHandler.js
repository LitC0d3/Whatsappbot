const fs = require("fs");
const path = require("path");

// Carga de comandos en caliente
const commands = new Map();
fs.readdirSync(path.join(__dirname, "../commands")).forEach(file => {
  if (file.endsWith(".js")) {
    const command = require(`../commands/${file}`);
    commands.set(command.name, command);
  }
});

async function runMiddlewares(middlewares, ctx, fn) {
  let idx = -1;
  async function dispatch(i) {
    if (i <= idx) throw new Error("next() llamado varias veces");
    idx = i;
    const mw = middlewares[i] || fn;
    return mw ? mw(ctx, () => dispatch(i + 1)) : null;
  }
  return dispatch(0);
}

async function handleCommand(client, msg, command, args, currentUser) {
  if (!commands.has(command)) {
    return msg.reply("❌ Comando no reconocido. Usa *!help*");
  }
  const cmd = commands.get(command);
  const ctx = { client, msg, args, currentUser };
  const middlewares = cmd.middleware || [];
  try {
    await runMiddlewares(middlewares, ctx, async () => cmd.execute(ctx));
  } catch (err) {
    console.error(err);
    msg.reply("⚠️ Ocurrió un error ejecutando el comando.");
  }
}

module.exports = { handleCommand };
