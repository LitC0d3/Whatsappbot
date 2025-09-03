const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { handleMessage } = require("./src/handlers/messageHandler");

// Inicializar cliente con sesión guardada
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true }
});

// Generar QR en consola
client.on("qr", qr => {
    qrcode.generate(qr, { small: true });
});

// Listo
client.on("ready", () => {
    console.log("[Bot] ✅ Conectado a WhatsApp");
});

// Manejo de mensajes
client.on("message", msg => handleMessage(client, msg));

client.initialize();
