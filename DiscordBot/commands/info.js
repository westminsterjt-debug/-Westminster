const { SlashCommandBuilder, EmbedBuilder, version } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('info')
        .setDescription('Shows information about the bot'),
    
    async execute(interaction) {
        const client = interaction.client;
        const uptime = process.uptime();
        
        // Calculate uptime in readable format
        const days = Math.floor(uptime / 86400);
        const hours = Math.floor(uptime / 3600) % 24;
        const minutes = Math.floor(uptime / 60) % 60;
        const seconds = Math.floor(uptime % 60);
        
        const uptimeString = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        
        const infoEmbed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('🤖 Bot Information')
            .setThumbnail(client.user.displayAvatarURL())
            .addFields(
                { name: '📊 Servers', value: `${client.guilds.cache.size}`, inline: true },
                { name: '👥 Users', value: `${client.users.cache.size}`, inline: true },
                { name: '📝 Commands', value: `${client.commands.size}`, inline: true },
                { name: '⏱️ Uptime', value: uptimeString, inline: true },
                { name: '💓 Ping', value: `${client.ws.ping}ms`, inline: true },
                { name: '📦 Discord.js', value: `v${version}`, inline: true },
                { name: '🟢 Node.js', value: process.version, inline: true },
                { name: '💾 Memory Usage', value: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`, inline: true },
                { name: '🆔 Bot ID', value: client.user.id, inline: true }
            )
            .setTimestamp()
            .setFooter({ 
                text: `Requested by ${interaction.user.tag}`, 
                iconURL: interaction.user.displayAvatarURL() 
            });

        await interaction.reply({ embeds: [infoEmbed] });
    },
};
