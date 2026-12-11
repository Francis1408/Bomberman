const http = require("http");
const WebSocketClient = require("websocket").client
const readline = require('readline')

// Readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const websocket = new WebSocketClient() 


websocket.on('connect', connection => {
    console.log('WebSocket Client Connected');
    

    // Wiring the actions
    connection.on('open', () => {console.log('Connected to the Websocket server')})
    connection.on('error', (error) => {console.error('WebSocket error:', error)})
    connection.on('message', (message) => {console.log(`Received message from Server: ${message.utf8Data}`)})
    connection.on("close", () => {
        console.log("Disconnected from the server")
        process.exit(0) 
    })

    promptMessage(connection);

})

websocket.connect('ws://localhost:8080/')

function promptMessage(connection) {
    rl.question(`Enter a message (or "exit" to quit):`, (message) => {
        if (message.toLocaleLowerCase() === 'exit') {
            connection.close();
            rl.close();
            return;
        }
        connection.send(message);
        promptMessage(connection);
    })
}

