const { launchBrowser, goToServer, startServer, stopServer, restartServer, serverInfo } = require("../services/aternosService");

module.exports = {
  name: "server",
  description: "Controla tu servidor Aternos: info, start, stop, restart",
  async execute({ client, msg, args }) {
    if (!args.length) {
      return client.sendMessage(msg.from, "Uso: !server info/start/stop/restart");
    }

    const action = args[0].toLowerCase();

    const { browser, page } = await launchBrowser();
    await goToServer(page);

    let response = "";
    if (action === "start") response = await startServer(page);
    else if (action === "stop") response = await stopServer(page);
    else if (action === "restart") response = await restartServer(page);
    else if (action === "info") response = await serverInfo(page);
    else response = "Comando no válido. Usa info/start/stop/restart";

    await client.sendMessage(msg.from, response);
    // await browser.close(); // Opcional: cierra el navegador
  },
};
