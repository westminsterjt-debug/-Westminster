# Discord Bot Project

## Overview

This is a Discord bot built with Discord.js v14 that provides basic utility commands and features, along with a REST API server for team member management. The bot uses slash commands for user interaction and includes essential commands like ping, help, and bot information. It's designed with a modular architecture that allows for easy command and event management, making it simple to extend with additional functionality.

## Recent Changes (August 14, 2025)

- Added Express.js API server with CORS support
- Created REST API endpoints for team member data retrieval
- Integrated Discord presence and role-based team member organization
- Implemented dual-service architecture (Discord bot + API server)
- Added comprehensive error handling and logging for API requests

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Core Framework
- **Discord.js v14**: Modern Discord API wrapper with slash command support
- **Node.js**: Runtime environment with ES6+ features
- **Express.js**: RESTful API server for web integration and team data endpoints
- **CORS**: Cross-origin resource sharing for web application integration
- **Environment Configuration**: Uses dotenv for secure token and configuration management

### Modular Command System
- **Command Handler**: Centralized command loading and validation system located in `handlers/commandHandler.js`
- **Slash Commands**: All commands are implemented as Discord slash commands using `SlashCommandBuilder`
- **Command Structure**: Each command requires `data` (command definition) and `execute` (command logic) properties
- **Auto-Discovery**: Commands are automatically loaded from the `commands/` directory

### Event-Driven Architecture
- **Event System**: Uses Discord.js event handlers for bot lifecycle management
- **Interaction Handling**: Centralized interaction processing in `events/interactionCreate.js`
- **Ready State Management**: Bot initialization and presence setting in `events/ready.js`

### Error Handling & Logging
- **Custom Logger**: Simple logging utility with colored output and timestamp formatting
- **Global Error Handling**: Unhandled rejection and exception catching with graceful degradation
- **Command Error Recovery**: Graceful error responses to users when commands fail

### Command Deployment
- **Deployment Script**: Separate script (`deploy-commands.js`) for registering slash commands with Discord
- **Guild vs Global**: Supports both development (guild-specific) and production (global) command deployment
- **Auto-Discovery**: Automatically discovers and deploys all commands from the commands directory

### Bot Configuration
- **Environment Variables**: Secure configuration using `.env` file for tokens and IDs
- **Guild Support**: Optional guild ID for development command deployment
- **Presence Management**: Configurable bot status and activity display

### API Server Architecture
- **REST API Endpoints**: `/api/team` for team member data, `/api/bot/info` for bot statistics
- **Role-Based Data Organization**: Fetches Discord members and organizes by roles (owner, management, admin, moderator, developer)
- **Real-Time Discord Integration**: Direct Discord API integration for live member data and presence information
- **CORS-Enabled**: Configured for cross-origin requests to support web applications
- **Port Configuration**: Runs on port 5000 with proper host binding for external access

## External Dependencies

### Discord Integration
- **Discord.js Library**: Primary dependency for Discord API interaction
- **Discord Developer Portal**: Required for bot token, client ID, and application management
- **Slash Command Registration**: Uses Discord's REST API for command deployment

### Development Dependencies
- **dotenv**: Environment variable management for secure configuration
- **Node.js Runtime**: Requires Node.js 16.11.0 or higher for Discord.js compatibility
- **Express.js**: Web framework for API server functionality
- **CORS**: Cross-origin resource sharing middleware

### Optional Integrations
- **Guild-Specific Deployment**: Supports development in specific Discord servers
- **Global Command Deployment**: Production deployment across all servers (with 1-hour propagation delay)