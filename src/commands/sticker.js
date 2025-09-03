const { MessageMedia } = require("whatsapp-web.js");
const sharp = require("sharp");

module.exports = {
  name: "sticker",
  description: "Convierte una imagen o GIF en sticker con texto opcional en arriba, centro o abajo.",
  async execute({ client, msg, args }) {
    try {
      let mediaMsg = msg;
      if (!msg.hasMedia && msg.hasQuotedMsg) {
        mediaMsg = await msg.getQuotedMessage();
      }

      if (!mediaMsg.hasMedia) {
        return client.sendMessage(
          msg.from,
          "⚠️ Por favor envía o responde a una imagen o GIF con el comando !sticker"
        );
      }

      const media = await mediaMsg.downloadMedia();
      if (!media || !media.data) {
        return client.sendMessage(msg.from, "❌ No se pudo descargar la imagen.");
      }

      const mediaBuffer = Buffer.from(media.data, "base64");
      let stickerBuffer;

      if (media.mimetype.includes("gif")) {
        // Stickers animados: se envían tal cual
        stickerBuffer = mediaBuffer;
      } else {
        let image = sharp(mediaBuffer).resize(512, 512, {
          fit: "contain",
          background: { r: 0, g: 0, b: 0, alpha: 0 }
        });

        if (args.length) {
          // Extraer posición si el primer argumento es "arriba", "centro" o "abajo"
          let position = "arriba"; // valor por defecto
          if (["arriba", "centro", "abajo"].includes(args[0].toLowerCase())) {
            position = args.shift().toLowerCase();
          }

          const text = args.join(" ");
          
          // Función que devuelve el atributo y del SVG según la posición
          const getY = (pos) => {
            switch(pos) {
              case "arriba": return "10%";
              case "centro": return "50%";
              case "abajo": return "90%";
              default: return "10%";
            }
          };

          const svgText = `
            <svg width="512" height="512">
              <style>
                .title { fill: white; font-size: 48px; font-weight: bold; font-family: sans-serif; }
              </style>
              <text x="50%" y="${getY(position)}" text-anchor="middle" dominant-baseline="middle" class="title">${text}</text>
            </svg>
          `;

          image = image.composite([{ input: Buffer.from(svgText), gravity: "center" }]);
        }

        stickerBuffer = await image.webp().toBuffer();
      }

      const sticker = new MessageMedia(
        media.mimetype.includes("gif") ? "image/gif" : "image/webp",
        stickerBuffer.toString("base64")
      );

      await client.sendMessage(msg.from, sticker, {
        sendMediaAsSticker: true,
        stickerName: "BotSticker",
        stickerAuthor: "ToxicBot",
      });

    } catch (err) {
      console.error(err);
      client.sendMessage(msg.from, "❌ Ocurrió un error al crear el sticker.");
    }
  },
};
