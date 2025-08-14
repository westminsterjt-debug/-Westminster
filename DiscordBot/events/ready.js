const { Events, ActivityType } = require('discord.js');
const logger = require('../utils/logger.js');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        logger.info(`Ready! Logged in as ${client.user.tag}`);
        logger.info(`Bot is in ${client.guilds.cache.size} servers`);
        logger.info(`Serving ${client.users.cache.size} users`);
        
        // Set bot presence/status
        client.user.setPresence({
            activities: [{
                name: '/help for commands',
                type: ActivityType.Listening,
            }],
            status: 'online',
        });
        
        logger.info('Bot presence set successfully');
    },
};
