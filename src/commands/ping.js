module.exports = {
  name: "ping",
  description: "Pong",
  async execute({ msg }) {
    await msg.reply("🏓 Pong!");
  }
};
