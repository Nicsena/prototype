import Logger from "../logger.js";
import { formatDate } from "../utils.js";

function requestLogger(req, res, next) {
    const startTime = Date.now();
    const time = formatDate(new Date(startTime));

    const forwardedFor = req.headers["x-forwarded-for"];
    const IP = req.headers["cf-connecting-ip"] || (typeof forwardedFor === "string" ? forwardedFor.split(",")[0] : undefined) || req.ip;

    const host = req.hostname;
    const userAgent = req.get("User-Agent") || "Unknown User Agent";
    const path = decodeURI(req.url) || decodeURI(req.originalUrl) || "";
    const method = req.method;
    const referer = req.get("referer") || "No Referer";

    // --> - Request Received
    // <-- - Response Completed

    console.log(`[${time}] --> ${method} ${path} - IP: ${IP} - Host: ${host} - Referer: ${referer} - UA: ${userAgent}`)

    if (["POST", "PUT", "PATCH"].includes(method)) {
        console.log("[BODY]", req.body);
    }

    res.on("finish", () => {
        const duration = Date.now() - startTime;
        const status = res.statusCode;

        //console.log(`[${time}] [${IP}] [${status}] [${duration}ms] ${method} ${path} - ${host} - ${referer} - ${userAgent}`);
        console.log(`[${time}] <-- ${status} ${method} ${path} (${duration}ms)`)

    });

    next();
};

export default requestLogger;