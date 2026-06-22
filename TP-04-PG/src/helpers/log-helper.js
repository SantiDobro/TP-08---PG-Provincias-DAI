import 'dotenv/config'
import fs from 'fs';
import path from 'path';

class LogHelper {

    constructor() {
        this.filePath            = process.env.LOG_FILE_PATH;
        this.fileName            = process.env.LOG_FILE_NAME;
        this.logToFileEnabled    = (process.env.LOG_TO_FILE_ENABLED || 'false').toLowerCase() === 'true';
        this.logToConsoleEnabled = (process.env.LOG_TO_CONSOLE_ENABLED || 'false').toLowerCase() === 'true';
    }

    logError = (errorObject) => {
        const timestamp = new Date().toISOString();
        const message   = `${timestamp}: error - ${errorObject?.message ?? errorObject}`;
        const stack     = errorObject?.stack ? `Stack Trace:\n${errorObject.stack}` : '';
        const fullEntry = `${message}\n${stack}\n\n`;

        if (this.logToConsoleEnabled) {
            console.error(fullEntry);
        }

        if (this.logToFileEnabled) {
            this._writeToFile(fullEntry);
        }
    }

    _writeToFile = (content) => {
        try {
            if (!fs.existsSync(this.filePath)) {
                fs.mkdirSync(this.filePath, { recursive: true });
            }
            const fullFilePath = path.join(this.filePath, this.fileName);
            fs.appendFileSync(fullFilePath, content, { encoding: 'utf8' });
        } catch (fileError) {
            console.error(`No se pudo escribir el log en archivo: ${fileError.message}`);
        }
    }
}

export default new LogHelper();
