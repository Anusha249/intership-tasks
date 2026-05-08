// server.js

const http = require("http");

const server = http.createServer((req, res) => {

    // Home Route
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to the Home Page");
    }

    // About Route
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("This is the About Page");
    }

    // Contact Route
    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("This is the Contact Page");
    }

    // Services Route
    else if (req.url === "/services") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to Our Services");
    }

    // Invalid Route
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Page Not Found");
    }
});

// Server Port
const PORT = 5000;

// Start Server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});