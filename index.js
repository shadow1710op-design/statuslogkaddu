const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences
    ]
});

// Log when bot is ready
client.once("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// Logs status changes
client.on("presenceUpdate", (oldPresence, newPresence) => {
    if (!newPresence || !newPresence.user || newPresence.user.bot) return;

    const user = newPresence.user.tag;
    const status = newPresence.status; // online, offline, idle, dnd

    const logChannel = newPresence.guild.channels.cache.find(
        ch => ch.name === "status-logs" && ch.isTextBased()
    );

    if (logChannel) {
        const statusColors = {
            online: 0x00ff00,   // green
            idle: 0xffa500,     // orange
            dnd: 0xff0000,      // red
            offline: 0x808080   // gray
        };

        const statusEmojis = {
            online: "🟢",
            idle: "🌙",
            dnd: "⛔",
            offline: "⚫"
        };

        const embed = new EmbedBuilder()
            .setAuthor({ name: user, iconURL: newPresence.user.displayAvatarURL() })
            .setDescription(`${statusEmojis[status]} is now **${status.toUpperCase()}**`)
            .setColor(statusColors[status])
            .setTimestamp();

        logChannel.send({ embeds: [embed] });
    }
});


client.login(process.env.BOT_TOKEN);

