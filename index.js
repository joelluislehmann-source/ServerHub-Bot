
const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  SlashCommandBuilder,
  REST,
  Routes,
  PermissionFlagsBits
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const command = new SlashCommandBuilder()
  .setName("updates")
  .setDescription("Zeigt den aktuellen ServerHub-Status")
  .setDefaultMemberPermissions(
    PermissionFlagsBits.Administrator
  );

client.once("ready", () => {
  console.log(`ServerHub Bot online: ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "updates") return;

  const embed = new EmbedBuilder()
    .setColor("#5865F2")
    .setTitle("🚀 ServerHub – Projektstatus")
    .setDescription("Willkommen bei den offiziellen ServerHub Updates!")
    .addFields(
      { name: "🌐 Website", value: "🟢 Online", inline: true },
      { name: "📢 Ankündigungen", value: "🟢 Fertig", inline: true },
      { name: "👥 Team-System", value: "🟡 In Arbeit", inline: true },
      { name: "🤖 KI-Support", value: "🟡 In Einrichtung", inline: true },
      {
        name: "📋 Kommende Updates",
        value: "• KI-Support aktivieren\n• Team-System fertigstellen\n• Neue Funktionen testen"
      }
    )
    .setFooter({ text: "ServerHub • Gemeinsam wachsen" })
    .setTimestamp();

  await interaction.reply({ embeds: [embed] });
});

async function start() {
  const token = process.env.DISCORD_TOKEN;
  const clientId = process.env.CLIENT_ID;
  const guildId = process.env.GUILD_ID;

  if (!token || !clientId || !guildId) {
    throw new Error("Bot-Konfiguration fehlt!");
  }

  const rest = new REST({ version: "10" }).setToken(token);

  await rest.put(
    Routes.applicationGuildCommands(clientId, guildId),
    { body: [command.toJSON()] }
  );

  await client.login(token);
}

start().catch(console.error);
