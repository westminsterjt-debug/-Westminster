const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger.js');

/**
 * Command handler for loading and managing bot commands
 */
class CommandHandler {
    /**
     * Load all commands from the commands directory
     * @param {Client} client - The Discord client instance
     */
    loadCommands(client) {
        const commandsPath = path.join(__dirname, '../commands');
        
        if (!fs.existsSync(commandsPath)) {
            logger.error('Commands directory not found!');
            return;
        }

        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
        
        logger.info(`Loading ${commandFiles.length} commands...`);

        for (const file of commandFiles) {
            const filePath = path.join(commandsPath, file);
            
            try {
                const command = require(filePath);
                
                // Validate command structure
                if (!this.validateCommand(command)) {
                    logger.warn(`Skipping invalid command file: ${file}`);
                    continue;
                }
                
                // Set a new item in the Collection with the key as the command name and the value as the exported module
                client.commands.set(command.data.name, command);
                logger.info(`Loaded command: ${command.data.name}`);
                
            } catch (error) {
                logger.error(`Error loading command ${file}:`, error);
            }
        }
        
        logger.info(`Successfully loaded ${client.commands.size} commands`);
    }

    /**
     * Validate command structure
     * @param {Object} command - The command object to validate
     * @returns {boolean} - Whether the command is valid
     */
    validateCommand(command) {
        if (!command.data || !command.execute) {
            return false;
        }
        
        if (typeof command.execute !== 'function') {
            return false;
        }
        
        if (!command.data.name || !command.data.description) {
            return false;
        }
        
        return true;
    }

    /**
     * Reload a specific command
     * @param {Client} client - The Discord client instance
     * @param {string} commandName - The name of the command to reload
     */
    reloadCommand(client, commandName) {
        try {
            const commandPath = path.join(__dirname, '../commands', `${commandName}.js`);
            
            if (!fs.existsSync(commandPath)) {
                logger.error(`Command file not found: ${commandName}.js`);
                return false;
            }
            
            // Delete from require cache
            delete require.cache[require.resolve(commandPath)];
            
            // Reload the command
            const command = require(commandPath);
            
            if (!this.validateCommand(command)) {
                logger.error(`Invalid command structure: ${commandName}`);
                return false;
            }
            
            client.commands.set(command.data.name, command);
            logger.info(`Reloaded command: ${commandName}`);
            return true;
            
        } catch (error) {
            logger.error(`Error reloading command ${commandName}:`, error);
            return false;
        }
    }
}

module.exports = new CommandHandler();
