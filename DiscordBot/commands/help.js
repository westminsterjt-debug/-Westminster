const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Shows all available commands and their descriptions'),
    
    async execute(interaction) {
        const commands = interaction.client.commands;
        
        const helpEmbed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('📚 Bot Commands')
            .setDescription('Here are all the available commands:')
            .setTimestamp()
            .setFooter({ 
                text: `Requested by ${interaction.user.tag}`, 
                iconURL: interaction.user.displayAvatarURL() 
            });

        commands.forEach(command => {
            helpEmbed.addFields({
                name: `/${command.data.name}`,
                value: command.data.description,
                inline: true
            });
        });

        await interaction.reply({ 
            embeds: [helpEmbed],
            ephemeral: true 
        });
    },
};
