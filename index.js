const axios = require("axios");
const fs = require("fs");

// Icecast JSON status endpoint (example: http://localhost:8000/status-json.xsl)
const icecastUrl = "";

// Mountpoint to monitor (example: "/stream")
const mountpoint = "/";

// Interval in milliseconds (5000ms = 5 seconds)
const interval = 5000;

async function checkStream() {
    try {
        // Request Icecast JSON status with a 3-second timeout
        const response = await axios.get(icecastUrl, { timeout: 3000 });
        const data = response.data;

        // Extract sources from Icecast response
        const sources = data.icestats && data.icestats.source;

        // If no sources found, write "Stream not found"
        if (!sources) {
            fs.writeFileSync("meta.txt", "Stream not found", "utf8");
            console.log("[INFO] No stream sources found");
            return;
        }

        // Ensure sources is always treated as an array
        const list = Array.isArray(sources) ? sources : [sources];

        // Find the matching mountpoint
        const flux = list.find(s => 
            s.listenurl && s.listenurl.endsWith(mountpoint)
        );

        // If mountpoint is not found
        if (!flux) {
            fs.writeFileSync("meta.txt", "Stream not found", "utf8");
            console.log("[INFO] Mountpoint not found:", mountpoint);
            return;
        }

        // Get stream title (fallback to "Unknown" if empty)
        const streamTitle = flux.title || "Unknown";

        // Write the stream title to file
        fs.writeFileSync("meta.txt", streamTitle, "utf8");
        console.log("[OK] Written:", streamTitle);

    } catch (err) {
        // If Icecast is unreachable or request fails
        fs.writeFileSync("meta.txt", "Icecast error", "utf8");
        console.log("[ERROR] Icecast unreachable:", err.message);
    }
}

// Infinite loop running every X seconds with crash protection
function start() {
    console.log("Icecast monitoring script started (24/7 mode)...");
    
    // Run every interval
    setInterval(checkStream, interval);

    // Immediate execution on startup
    checkStream();
}

// Prevent script from crashing on unexpected errors
process.on("uncaughtException", (err) => {
    console.log("[CRITICAL] Uncaught exception:", err);
});

process.on("unhandledRejection", (err) => {
    console.log("[CRITICAL] Unhandled promise rejection:", err);
});

// Start the script
start();