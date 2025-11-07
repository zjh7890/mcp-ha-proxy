import * as fs from 'fs';
import * as path from 'path';

class Logger {
  private logPath: string | null = null;
  private logStream: fs.WriteStream | null = null;

  setLogPath(logPath: string) {
    this.logPath = logPath;
    
    // Create log directory if it doesn't exist
    const logDir = path.dirname(logPath);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }

    // Create write stream
    this.logStream = fs.createWriteStream(logPath, { flags: 'a' });
  }

  private formatMessage(level: string, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}\n`;
  }

  private write(level: string, message: string) {
    if (this.logStream) {
      this.logStream.write(this.formatMessage(level, message));
    }
  }

  info(message: string) {
    this.write('INFO', message);
  }

  debug(message: string) {
    this.write('DEBUG', message);
  }

  warn(message: string) {
    this.write('WARN', message);
  }

  error(message: string) {
    this.write('ERROR', message);
  }

  close() {
    if (this.logStream) {
      this.logStream.end();
      this.logStream = null;
    }
  }
}

export const logger = new Logger();
