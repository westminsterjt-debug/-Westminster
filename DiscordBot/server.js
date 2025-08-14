const express = require('express');
const cors = require('cors');
const { Client, GatewayIntentBits } = require('discord.js');
const logger = require('./utils/logger.js');
const { token } = require('./config.js');

const app = express();

// Enable CORS for web requests
app.use(cors({
    origin: '*', // Allow all origins for now - can be restricted later
    methods: ['GET']
}));

app.use(express.json());

// Create Discord client for API purposes
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences
    ]
});

// Keep the server alive endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'Bot API is running!',
        uptime: process.uptime(),
        endpoints: [
            '/api/team - Get team members by role',
            '/api/bot/info - Get bot information'
        ]
    });
});

// API endpoint to get team members
app.get('/api/team', async (req, res) => {
    try {
        if (!client.isReady()) {
            return res.status(503).json({ error: 'Bot is not ready yet' });
        }

        const guild = await client.guilds.fetch('1382141607108808704');
        const members = await guild.members.fetch();

        const roleIds = {
            owner: '1396932499044569149',
            management: '1404943939974467697',
            admin: '1404943939974467696',
            moderator: '1382141607108808705',
            developer: '1382141607108808706'
        };

        const teamMembers = {
            owners: [],
            management: [],
            admins: [],
            moderators: [],
            developers: []
        };

        members.forEach(member => {
            // Skip bots
            if (member.user.bot) return;

            const memberData = {
                name: member.displayName,
                avatar: member.user.displayAvatarURL({ dynamic: true, size: 256 }),
                tag: member.user.tag,
                status: member.presence?.status || 'offline',
                bio: member.presence?.activities?.[0]?.state || 'Member of Westminster RP Team',
                joinedAt: member.joinedAt?.toISOString() || null
            };

            // Check roles and add member to appropriate teams (priority order)
            if (member.roles.cache.has(roleIds.owner)) {
                teamMembers.owners.push(memberData);
            } else if (member.roles.cache.has(roleIds.management)) {
                teamMembers.management.push(memberData);
            } else if (member.roles.cache.has(roleIds.admin)) {
                teamMembers.admins.push(memberData);
            } else if (member.roles.cache.has(roleIds.moderator)) {
                teamMembers.moderators.push(memberData);
            } else if (member.roles.cache.has(roleIds.developer)) {
                teamMembers.developers.push(memberData);
            }
        });

        // Sort each team by join date (oldest first)
        Object.keys(teamMembers).forEach(team => {
            teamMembers[team].sort((a, b) => 
                new Date(a.joinedAt || 0) - new Date(b.joinedAt || 0)
            );
        });

        logger.info(`Team API request served - Total members: ${members.size}`);
        res.json(teamMembers);

    } catch (error) {
        logger.error('Error fetching team members:', error);
        res.status(500).json({ 
            error: 'Failed to fetch team members',
            message: error.message 
        });
    }
});

// API endpoint to get bot information
app.get('/api/bot/info', async (req, res) => {
    try {
        if (!client.isReady()) {
            return res.status(503).json({ error: 'Bot is not ready yet' });
        }

        const uptime = process.uptime();
        const days = Math.floor(uptime / 86400);
        const hours = Math.floor(uptime / 3600) % 24;
        const minutes = Math.floor(uptime / 60) % 60;
        const seconds = Math.floor(uptime % 60);

        const botInfo = {
            name: client.user.tag,
            avatar: client.user.displayAvatarURL({ dynamic: true, size: 256 }),
            id: client.user.id,
            servers: client.guilds.cache.size,
            users: client.users.cache.size,
            uptime: `${days}d ${hours}h ${minutes}m ${seconds}s`,
            ping: client.ws.ping,
            status: 'online'
        };

        res.json(botInfo);
    } catch (error) {
        logger.error('Error fetching bot info:', error);
        res.status(500).json({ 
            error: 'Failed to fetch bot information',
            message: error.message 
        });
    }
});

// Discord bot ready event
client.once('ready', () => {
    logger.info(`API Client ready! Logged in as ${client.user.tag}`);
    logger.info(`API serving ${client.guilds.cache.size} servers`);
});

// Error handling for the API client
client.on('error', error => {
    logger.error('Discord API client error:', error);
});

// Start the server
const port = process.env.PORT || 5000;
app.listen(port, '0.0.0.0', () => {
    logger.info(`API Server running on port ${port}`);
});

// Login with the bot token
client.login(token).catch(error => {
    logger.error('Failed to login API client:', error);
    process.exit(1);
});

// Global error handling
process.on('unhandledRejection', error => {
    logger.error('Unhandled promise rejection in API server:', error);
});

process.on('uncaughtException', error => {
    logger.error('Uncaught exception in API server:', error);
    process.exit(1);
});