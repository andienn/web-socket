const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

let userCount = 0;

console.log('WebSocket server is running on ws://localhost:8080');

wss.on('connection', (ws) => {
  userCount++;
  ws.username = `User${userCount}`;
  console.log('New client connected');
  ws.send(`Welcome ${ws.username}! You are connected to the WebSocket server.`);

  ws.on('message', (message) => {
    console.log(`Received: ${message}`);

    // Broadcast message to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`${ws.username}: ${message}`);
      }
    });
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});