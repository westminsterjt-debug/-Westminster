const { Events } = require('discord.js');
const logger = require('../utils/logger.js');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {
        // Handle slash commands
        if (interaction.isChatInputCommand()) {
            const command = interaction.client.commands.get(interaction.commandName);

            if (!command) {
                logger.error(`No command matching ${interaction.commandName} was found.`);
                return;
            }

            try {
                logger.info(`${interaction.user.tag} executed /${interaction.commandName} in ${interaction.guild?.name || 'DM'}`);
                await command.execute(interaction);
            } catch (error) {
                logger.error(`Error executing ${interaction.commandName}:`, error);
                
                const errorMessage = {
                    content: '❌ There was an error while executing this command!',
                    ephemeral: true
                };

                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp(errorMessage);
                } else {
                    await interaction.reply(errorMessage);
                }
            }
        }
        
        // Handle button interactions (for future expansion)
        if (interaction.isButton()) {
            logger.info(`${interaction.user.tag} clicked button: ${interaction.customId}`);
            // Button interaction handling can be added here
        }
        
        // Handle select menu interactions (for future expansion)
        if (interaction.isAnySelectMenu()) {
            logger.info(`${interaction.user.tag} used select menu: ${interaction.customId}`);
            // Select menu interaction handling can be added here
        }
    },
};
