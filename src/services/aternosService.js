// services/aternosService.js
const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

// Configura aquí el path de tu Brave
const BRAVE_PATH = "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe";

// Ruta de cookies para mantener sesión
const COOKIES_PATH = path.join(__dirname, "../../cookies.json");

// ID de tu servidor
const SERVER_ID = "HMjCR6upXuktbsLw";

// Función utilitaria para esperar
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Función para abrir navegador y entrar a la página del servidor
async function openServerPage() {
  const browser = await puppeteer.launch({
    executablePath: BRAVE_PATH,
    headless: false,
    defaultViewport: null,
    args: ["--start-maximized"]
  });

  const page = await browser.newPage();

  if (fs.existsSync(COOKIES_PATH)) {
    const cookies = JSON.parse(fs.readFileSync(COOKIES_PATH, "utf8"));
    await page.setCookie(...cookies);
  }

await page.goto("https://aternos.org/server/", { 
    waitUntil: "domcontentloaded", // espera que el DOM se haya cargado, no todos los recursos
    timeout: 60000 // aumenta timeout a 60 segundos
});

  // Guardar cookies actualizadas
  const currentCookies = await page.cookies();
  fs.writeFileSync(COOKIES_PATH, JSON.stringify(currentCookies, null, 2));

  // Seleccionar servidor
  const serverSelector = `.server-body[data-id="${SERVER_ID}"]`;
  await page.waitForSelector(serverSelector, { timeout: 10000 });
  const server = await page.$(serverSelector);
  await server.click();
  console.log("Servidor seleccionado.");
  await delay(2000);

  return { browser, page };
}

// Función para manejar pantalla roja de AdBlock
async function handleRedScreen(page) {
  const redBtnSelector = "div.btn.btn-white.VaVTvFhvRoIo";
  const redBtn = await page.$(redBtnSelector);
  if (redBtn) {
    console.log("⚠️ Pantalla roja detectada, presionando botón...");
    await redBtn.click();
    await delay(5000); // Esperar los 5s de advertencia
    return true;
  }
  return false;
}

// Función genérica para presionar un botón por selectores
async function pressButton(page, selectors, retries = 5, waitMs = 2000) {
  for (let i = 0; i < retries; i++) {
    await handleRedScreen(page);
    for (const selector of selectors) {
      const btn = await page.$(selector);
      if (btn) {
        await btn.click();
        return true;
      }
    }
    await delay(waitMs);
  }
  return false;
}

// Iniciar servidor
async function startServer() {
  const { browser, page } = await openServerPage();
  const success = await pressButton(page, ['button.start', 'button#start', 'button[data-action="start"]']);
  console.log(success ? "✅ Servidor iniciado!" : "⚠️ No se pudo iniciar el servidor.");
  return { browser, page };
}

// Apagar servidor
async function stopServer() {
  const { browser, page } = await openServerPage();
  const success = await pressButton(page, ['button.stop', 'button#stop', 'button[data-action="stop"]']);
  console.log(success ? "🛑 Servidor detenido!" : "⚠️ No se pudo apagar el servidor.");
  return { browser, page };
}

// Reiniciar servidor
async function restartServer() {
  const { browser, page } = await openServerPage();
  const success = await pressButton(page, ['button.restart', 'button#restart', 'button[data-action="restart"]']);
  console.log(success ? "🔄 Servidor reiniciado!" : "⚠️ No se pudo reiniciar el servidor.");
  return { browser, page };
}

// Obtener info del servidor
async function getServerInfo() {
  const { browser, page } = await openServerPage();
  const nameEl = await page.$(".server-name");
  const playersEl = await page.$(".statusplayerbadge");
  const softwareEl = await page.$(".server-software-name");

  const name = nameEl ? await page.evaluate(el => el.textContent.trim(), nameEl) : "Desconocido";
  const players = playersEl ? await page.evaluate(el => el.textContent.trim(), playersEl) : "0/0";
  const software = softwareEl ? await page.evaluate(el => el.textContent.trim(), softwareEl) : "Desconocido";

  await browser.close();
  return { name, players, software };
}

module.exports = { startServer, stopServer, restartServer, getServerInfo };
