const http = require("http");
const WebSocketClient = require("websocket").client

const websocket = new WebSocketClient() 


websocket.on('connect', connection => {
    console.log('WebSocket Client Connected');
    

    // Wiring the actions
    connection.on('open', () => {console.log('Connected to the Websocket server')})
    connection.on('error', (error) => {console.error('WebSocket error:', error)})
    connection.on('message', (message) => {console.log(`Received message from Server: ${message.utf8Data}`)})
    connection.on("close", () => 
        console.log("Closed")
       
    )

})

websocket.connect('ws://localhost:8080/')



