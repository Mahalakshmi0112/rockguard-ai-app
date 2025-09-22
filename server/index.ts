//waittt
/*import express from 'express';
import cors from 'cors';

const app = express();
const port = 4000; // We'll run the backend on a different port

app.use(cors()); // Allows your React app to communicate with this server
app.use(express.json());

// --- 1. Simulate Sensor Data ---
// This function generates random data as if it were from real sensors.
const generateMockSensorData = () => ({
  seismicActivity: Math.random(), // 0.0 to 1.0
  moistureLevel: Math.random(),   // 0.0 to 1.0
  geologicalStress: Math.random(), // 0.0 to 1.0
});

// --- 2. Simulate the "AI/ML Model" ---
// This function takes sensor data and uses simple logic to "predict" a risk.
// This mimics what a real ML model would do.
const predictRockfallRisk = (sensorData: { seismicActivity: number; moistureLevel: number; geologicalStress: number }) => {
  const { seismicActivity, moistureLevel, geologicalStress } = sensorData;
  const riskScore = (seismicActivity * 0.5) + (moistureLevel * 0.3) + (geologicalStress * 0.2);

  if (riskScore > 0.7) {
    return { status: 'active', level: 'danger', description: 'Critical risk detected. High seismic activity and moisture levels.' };
  }
  if (riskScore > 0.4) {
    return { status: 'acknowledged', level: 'warning', description: 'Elevated risk. Moderate geological stress.' };
  }
  return { status: 'resolved', level: 'safe', description: 'All parameters are within normal ranges.' };
};

// --- 3. Create the API Endpoint ---
// This is the URL your React app will call.
app.get('/api/alerts', (req, res) => {
  console.log('GET /api/alerts: Generating new predictions...');

  const zones = ['A-3', 'B-2', 'C-1', 'D-1'];
  
  // Create a new set of "predicted" alerts every time the API is called
  const predictedAlerts = zones.map((zone, index) => {
    const sensorData = generateMockSensorData();
    const prediction = predictRockfallRisk(sensorData);
    
    return {
      id: (index + 1).toString(),
      title: `${prediction.level === 'danger' ? 'Critical' : 'Risk'} - Zone ${zone}`,
      description: prediction.description,
      location: `Sector ${zone}, Level ${Math.floor(Math.random() * 3) + 1}`,
      timestamp: 'Just now',
      status: prediction.status,
    };
  });
  
  res.json(predictedAlerts);
});

app.listen(port, () => {
  console.log(`🤖 Mock AI server running at http://localhost:${port}`);
});*/




import express from 'express';
import cors from 'cors';
import http from 'http'; // Import http
import { Server } from 'socket.io'; // Import Server from socket.io

const app = express();
const server = http.createServer(app); // Create an http server from the app
const io = new Server(server, { // Attach socket.io to the server
  cors: {
    origin: "http://localhost:5173", // Your React app's address
    methods: ["GET", "POST"]
  }
});

const port = 4000;

// ... (Your generateMockSensorData and predictRockfallRisk functions remain the same)

// No longer need app.get('/api/alerts'). Socket.IO will handle it.

// This runs when a user's browser connects to the server
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Send new alerts every 5 seconds
  const interval = setInterval(() => {
    const zones = ['A-3', 'B-2', 'C-1', 'D-1'];
    const predictedAlerts = zones.map((zone, index) => {
      // ... (your logic to generate alerts is the same)
    });

    // Push the new data to all connected clients
    socket.emit('new-alert', predictedAlerts);
    console.log('Pushed new alerts to clients.');
    
  }, 5000); // Every 5 seconds

  // This runs when a user disconnects
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    clearInterval(interval); // Stop sending data for this user
  });
});

server.listen(port, () => {
  console.log(`🤖 Real-time server running at http://localhost:${port}`);
});