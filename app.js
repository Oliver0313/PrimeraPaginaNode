const http = require("http");
const router = require("./routes/route")

const server = http.createServer(router);

server.listen(8080);