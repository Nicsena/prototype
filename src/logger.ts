import chalk from "chalk";
import { env }  from "./config/env";
import { formatDate } from "./utils";
// var noLogs = env?.NO_LOGS || false;
const noLogs: boolean = (env.NO_LOGS ? env.NO_LOGS : false);

const importantLevels = [ // Show even noLogs is true
    "debug",
    "error"
]

const levelColors = {
    "INFO": chalk.blue,
    "SUCCESS": chalk.green,
    "WARN": chalk.yellow,
    "ERROR": chalk.red,
    "FAILURE": chalk.red,
    "DEBUG": chalk.white,
};

class Logger {
    constructor() {

    };

    log(module, message, level) {
        if(noLogs === true && !importantLevels.includes(level)) return;

        module = module.toUpperCase() || module || "MODULE";
        level = level?.toUpperCase() || "INFO";

        const now = formatDate(new Date());
        const formattedMessage = (typeof message === "string") ? `[${now}] [${module}] ${levelColors[level](level)}: ${message}` : message;

        if(level === "INFO") { 
            console.info(formattedMessage);
        }
        else if(level === "SUCCESS") {
            console.info(formattedMessage);
        } 
        else if(level === "WARN") { 
            console.warn(formattedMessage); 
        } 
        else if(level === "ERROR") { 
            console.error(formattedMessage); 
        }
        else if(level === "FAILURE") {
            console.error(formattedMessage);
        }
        else if(level === "DEBUG") {
            console.debug(formattedMessage);
        }
        else {
            console.info(formattedMessage);
        };

    };

    info(module, message) {
        this.log(module, message, "info");
    };

    success(module, message) {
        this.log(module, message, "success");
    };

    warn(module, message) {
        this.log(module, message, "warn");
    };

    error(module, message) {
        this.log(module, message, "error");
    };

    failure(module, message) {
        this.log(module, message, "failure");
    };

    debug(module, message) {
        this.log(module, message, "debug");
    };

    exception(module, exception, message) {
        let finalMessage = exception;
        if(message) finalMessage = `${message}: ${exception}`;
        this.log(module, finalMessage, "error");
    };

};


export default Logger;

// module.exports = new Logger();