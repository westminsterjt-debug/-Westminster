/**
 * Simple logging utility for the Discord bot
 * Provides different log levels with timestamps and colors
 */

const logLevels = {
    ERROR: 0,
    WARN: 1,
    INFO: 2,
    DEBUG: 3
};

const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    green: '\x1b[32m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

class Logger {
    constructor() {
        this.level = logLevels.INFO; // Default log level
    }

    formatMessage(level, message, ...args) {
        const timestamp = new Date().toISOString();
        const formattedArgs = args.length > 0 ? ' ' + args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg
        ).join(' ') : '';
        
        return `[${timestamp}] [${level}] ${message}${formattedArgs}`;
    }

    error(message, ...args) {
        if (this.level >= logLevels.ERROR) {
            console.error(colors.red + this.formatMessage('ERROR', message, ...args) + colors.reset);
        }
    }

    warn(message, ...args) {
        if (this.level >= logLevels.WARN) {
            console.warn(colors.yellow + this.formatMessage('WARN', message, ...args) + colors.reset);
        }
    }

    info(message, ...args) {
        if (this.level >= logLevels.INFO) {
            console.log(colors.green + this.formatMessage('INFO', message, ...args) + colors.reset);
        }
    }

    debug(message, ...args) {
        if (this.level >= logLevels.DEBUG) {
            console.log(colors.cyan + this.formatMessage('DEBUG', message, ...args) + colors.reset);
        }
    }

    setLevel(level) {
        if (typeof level === 'string') {
            this.level = logLevels[level.toUpperCase()] || logLevels.INFO;
        } else {
            this.level = level;
        }
    }
}

module.exports = new Logger();
