const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ],
});

const PREFIX = "!";
const BOT_NAME = "ATC SUNPHUQUOC";

client.once("ready", () => {
  console.log(`🌴 ${BOT_NAME} đã online: ${client.user.tag}`);
  client.user.setActivity("Phú Quốc | !help", { type: 3 });
});

// ====== SỰ KIỆN CHÀO THÀNH VIÊN ======
client.on("guildMemberAdd", member => {
  const channel = member.guild.systemChannel;
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor("#00ffcc")
    .setTitle(`🌴 Chào mừng đến với ${BOT_NAME}`)
    .setDescription(`Xin chào ${member}\nChúc bạn có thời gian vui vẻ tại **Phú Quốc** 🌊`)
    .setThumbnail(member.user.displayAvatarURL());

  channel.send({ embeds: [embed] });
});

// ====== LỆNH ======
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const cmd = args.shift().toLowerCase();

  // HELP
  if (cmd === "help") {
    const embed = new EmbedBuilder()
      .setColor("#ffaa00")
      .setTitle("📌 ATC SUNPHUQUOC – DANH SÁCH LỆNH")
      .setDescription(`
!help – Xem lệnh
!ping – Kiểm tra bot
!hello – Chào hỏi
!info – Thông tin bot
!say <nội dung> – Bot nói hộ
!clear <số> – Xóa tin nhắn (Admin)
      `)
      .setFooter({ text: "ATC SUNPHUQUOC 🌴" });

    return message.reply({ embeds: [embed] });
  }

  // PING
  if (cmd === "ping") {
    return message.reply(" XIN CHÀO ĐÃ TIN TƯỞNG CHÚNG TÔI, XIN CHÚC QUÝ KHÁCH THẬT VUI VE VÀ HẠNH PHÚC");
  }

  // HELLO
  if (cmd === "hello") {
    return message.reply(`Xin chào ${message.author.username} 🌴`);
  }

  // INFO
  if (cmd === "info") {
    const embed = new EmbedBuilder()
      .setColor("#00ccff")
      .setTitle("ℹ️ Thông tin Bot")
      .addFields(
        { name: "Tên bot", value: BOT_NAME },
        { name: "Prefix", value: PREFIX },
        { name: "Server", value: `${message.guild.name}` }
      );
    return message.reply({ embeds: [embed] });
  }

  // SAY
  if (cmd === "say") {
    const text = args.join(" ");
    if (!text) return message.reply("❌ Nhập nội dung cần nói!");
    return message.channel.send(text);
  }

  // CLEAR (ADMIN)
  if (cmd === "clear") {
    if (!message.member.permissions.has("ManageMessages")) {
      return message.reply("❌ Bạn không có quyền!");
    }
    const amount = parseInt(args[0]);
    if (!amount || amount < 1 || amount > 100) {
      return message.reply("❌ Nhập số từ 1 → 100");
    }
    await message.channel.bulkDelete(amount, true);
    message.channel.send(`🧹 Đã xóa ${amount} tin nhắn`).then(msg =>
      setTimeout(() => msg.delete(), 3000)
    );
  }
});

client.login(process.env.TOKEN);
    
