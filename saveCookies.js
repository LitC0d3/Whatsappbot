const puppeteer = require('puppeteer-core'); // Core porque vamos a indicar la ruta del navegador
const fs = require('fs');
const path = require('path');

(async () => {
  // Ruta del ejecutable de Brave
  const bravePath = "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe";

  // Carpeta del perfil donde ya tienes la sesión de Google abierta
  const userDataDir = "C:\\Users\\Aldair\\AppData\\Local\\BraveSoftware\\Brave-Browser\\User Data\\Default";

const browser = await puppeteer.launch({
  headless: false,
  executablePath: "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
  userDataDir: "C:\\Users\\Aldair\\AppData\\Local\\BraveSoftware\\Brave-Browser\\User Data\\Default",
});

  const page = await browser.newPage();
  await page.goto('https://aternos.org/go/');

  console.log("🔹 Abre el sitio con tu sesión de Brave guardada.");

  // Guardar cookies automáticamente si quieres
  const cookies = await page.cookies();
  fs.writeFileSync(path.join(__dirname, 'cookies.json'), JSON.stringify(cookies, null, 2));
  console.log("✅ Cookies guardadas en cookies.json");

  // Aquí puedes continuar con tu función para iniciar el servidor
})();
