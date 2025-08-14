const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong and shows bot latency!'),
    
    async execute(interaction) {
        const sent = await interaction.reply({ 
            content: 'Pinging...', 
            fetchReply: true 
        });
        
        const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
        const wsLatency = interaction.client.ws.ping;
        
        await interaction.editReply({
            content: `🏓 Pong!\n📡 Roundtrip latency: ${roundtripLatency}ms\n💓 WebSocket heartbeat: ${wsLatency}ms`
        });
    },
};
