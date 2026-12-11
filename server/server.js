const http = require("http");
const WebSocketServer = require("websocket").server
let connection = null;


const httpserver = http.createServer((req, res) => {
    console.log("Request received");
    res.end("ok");
})

// Connection handshake
const websocket = new WebSocketServer({
    "httpServer": httpserver, // Always starts with HTTP protocol
})

// When receives a request
websocket.on("request", request => {

    // Everytime that receives, accept it
    connection = request.accept(null, request.origin)
    global.connection = connection // Declared global scope because the debug is so dumb and dont see connection
    connection.on("open", () => console.log("Opened"))
    connection.on("close", () => console.log("Closed"))
    connection.on("message", message => {

        console.log(`Received message ${message.utf8Data}`)
    })

    // Welcome message
    connection.send('Welcome to the Webosocket')

    // tick();

})

httpserver.listen(8080, () => console.log("Server listening"))


function tick() {

    connection.send(`Message ${Math.random()}`);
    setTimeout(tick, 1000); // Every 1 second
}