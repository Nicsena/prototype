import { env } from "./config/env.js";
import express from "express";
import bodyParser from "body-parser";
import Database from "./database/index.js";
import requestLogger from "./middleware/requestLogger.js";
import Settings from "./config/settings.js";
import Logger from "./logger.js"
import { wait } from "./utils.js";


// import axios from 'axios';

const logger = new Logger();
const PORT = env.PORT;

const app = express();
app.enable("trust proxy");
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static('public'));

app.use(requestLogger)

app.get("/", (req, res) => {
    res.status(200).render("index");
});

app.get("/headers", (req, res) => {
    const reqHeaders = req.headers;
    res.status(200).json(reqHeaders);
})


Database.init();
logger.info("server", "Connecting to Database.");
await Database.connect();
logger.info("server", "Connected to Database.");

// await Settings.set("test", "test key")
// await Settings.get("test")

await Settings.test();

const listener = app.listen(PORT, () => {
    logger.info("server", `Listening on port ${PORT}`);
});

