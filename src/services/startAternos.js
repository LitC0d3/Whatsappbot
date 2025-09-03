// services/aternosService.js
const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

const COOKIES_PATH = path.join(__dirname, "../../cookies.json");
const SERVER_ID = "HMjCR6upXuktbsLw";

// Función utilitaria para reemplazar page.waitForTimeout
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startServer() {
  const browser = await puppeteer.launch({
    headless: false,
    executablePath: "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
    defaultViewport: null,
    args: ["--start-maximized"]
  });

  const page = await browser.newPage();

  // Cargar cookies si existen
  if (fs.existsSync(COOKIES_PATH)) {
    const cookies = JSON.parse(fs.readFileSync(COOKIES_PATH, "utf8"));
    await page.setCookie(...cookies);
  }

  await page.goto("https://aternos.org/server/", { waitUntil: "networkidle2" });
  await delay(2000);

  // Guardar cookies para futuras sesiones
  const currentCookies = await page.cookies();
  fs.writeFileSync(COOKIES_PATH, JSON.stringify(currentCookies, null, 2));

  // Seleccionar servidor
  const serverSelector = `.server-body[data-id="${SERVER_ID}"]`;
  await page.waitForSelector(serverSelector, { timeout: 10000 });
  const server = await page.$(serverSelector);
  await server.click();
  console.log("Servidor seleccionado.");
  await delay(2000);

  // Función para manejar anuncios y pantalla roja
  async function handleAdsAndRedScreen() {
    const redScreenSelector = ".adblock-warning, .overlay-red, .overlay-close, button.close";
    try {
      const redScreen = await page.$(redScreenSelector);
      if (redScreen) {
        console.log("⚠️ Pantalla roja o anuncio detectado, cerrando...");
        await redScreen.click();
        await delay(5000); // Esperar 5s que Aternos requiere
        return true;
      }
    } catch (err) {
      // No pasa nada si no hay
    }
    return false;
  }

  // Esperar hasta que se pueda iniciar el servidor
  let started = false;
  for (let i = 0; i < 20; i++) { // Máximo 20 intentos
    await handleAdsAndRedScreen();

    const startBtn = await page.$('button.start, button#start, button[data-action="start"]');
    if (startBtn) {
      await startBtn.click();
      console.log("✅ Servidor iniciado correctamente.");
      started = true;
      break;
    } else {
      console.log("Botón start no disponible, esperando...");
      await delay(2000);
    }
  }

  if (!started) {
    console.log("❌ No se pudo iniciar el servidor después de varios intentos.");
  }

  // Mantener la página abierta para que el servidor siga activo
  // await browser.close(); // Si quieres cerrar automáticamente
}

module.exports = { startServer };
