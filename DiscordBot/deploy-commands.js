const { REST, Routes } = require('discord.js');
const { clientId, guildId, token } = require('./config.js');
const fs = require('fs');
const path = require('path');
const logger = require('./utils/logger.js');

/**
 * Script to deploy slash commands to Discord
 * Run this script whenever you add, remove, or modify commands
 */

const commands = [];

// Grab all the command files from the commands directory
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

// Grab the SlashCommandBuilder#toJSON() output of each command's data for deployment
for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    
    if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
        logger.info(`Added command for deployment: ${command.data.name}`);
    } else {
        logger.warn(`The command at ${filePath} is missing a required "data" or "execute" property.`);
    }
}

// Construct and prepare an instance of the REST module
const rest = new REST().setToken(token);

// Deploy the commands
(async () => {
    try {
        logger.info(`Started refreshing ${commands.length} application (/) commands.`);

        let data;
        
        if (guildId) {
            // Deploy to a specific guild for development
            logger.info(`Deploying commands to guild: ${guildId}`);
            data = await rest.put(
                Routes.applicationGuildCommands(clientId, guildId),
                { body: commands },
            );
        } else {
            // Deploy globally (takes up to 1 hour to update)
            logger.info('Deploying commands globally...');
            data = await rest.put(
                Routes.applicationCommands(clientId),
                { body: commands },
            );
        }

        logger.info(`Successfully reloaded ${data.length} application (/) commands.`);
        
        // List deployed commands
        data.forEach(command => {
            logger.info(`Deployed: /${command.name} - ${command.description}`);
        });
        
    } catch (error) {
        logger.error('Error deploying commands:', error);
        process.exit(1);
    }
})();
