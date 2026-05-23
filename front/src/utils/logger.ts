type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LoggerConfig {
  level: LogLevel;
  enabled: boolean;
}

class Logger {
  private config: LoggerConfig;

  constructor() {
    this.config = {
      level: 'debug',
      enabled: import.meta.env.DEV, // Only enabled in development
    };
  }

  private shouldLog(level: LogLevel): boolean {
    if (!this.config.enabled) return false;

    const levels: Record<LogLevel, number> = {
      debug: 0,
      info: 1,
      warn: 2,
      error: 3,
    };

    return levels[level] >= levels[this.config.level];
  }

  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog('debug')) {
      console.log(this.formatMessage('debug', message), ...args);
    }
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog('info')) {
      console.info(this.formatMessage('info', message), ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message), ...args);
    }
  }

  error(message: string, ...args: unknown[]): void {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message), ...args);
    }
  }

  // Method to log API calls
  api(method: string, url: string, status?: number, duration?: number): void {
    if (this.shouldLog('info')) {
      const message = `API ${method} ${url}`;
      const details = [];
      if (status) details.push(`Status: ${status}`);
      if (duration) details.push(`Duration: ${duration}ms`);

      if (details.length > 0) {
        console.info(
          this.formatMessage('info', `${message} (${details.join(', ')})`)
        );
      } else {
        console.info(this.formatMessage('info', message));
      }
    }
  }

  // Method to log user actions
  userAction(action: string, details?: Record<string, unknown>): void {
    if (this.shouldLog('info')) {
      const message = `User Action: ${action}`;
      if (details) {
        console.info(this.formatMessage('info', message), details);
      } else {
        console.info(this.formatMessage('info', message));
      }
    }
  }

  // Method to log component lifecycle
  component(
    componentName: string,
    lifecycle: 'mount' | 'unmount' | 'update',
    props?: Record<string, unknown>
  ): void {
    if (this.shouldLog('debug')) {
      const message = `Component ${componentName} ${lifecycle}`;
      if (props) {
        console.debug(this.formatMessage('debug', message), props);
      } else {
        console.debug(this.formatMessage('debug', message));
      }
    }
  }

  // Method to log authentication events
  auth(
    event: 'login' | 'logout' | 'token_refresh' | 'session_check',
    details?: Record<string, unknown>
  ): void {
    if (this.shouldLog('info')) {
      const message = `Auth: ${event}`;
      if (details) {
        console.info(this.formatMessage('info', message), details);
      } else {
        console.info(this.formatMessage('info', message));
      }
    }
  }

  // Method to log errors with stack traces
  errorWithStack(message: string, error: Error): void {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message), error);
      if (error.stack) {
        console.error('Stack trace:', error.stack);
      }
    }
  }

  // Method to group related logs
  group(label: string, callback: () => void): void {
    if (this.config.enabled) {
      console.group(label);
      callback();
      console.groupEnd();
    } else {
      callback();
    }
  }

  // Method to time operations
  time(label: string): void {
    if (this.config.enabled) {
      console.time(label);
    }
  }

  timeEnd(label: string): void {
    if (this.config.enabled) {
      console.timeEnd(label);
    }
  }
}

// Create and export a singleton instance
export const logger = new Logger();

// Export the Logger class for testing or custom instances
export { Logger };
