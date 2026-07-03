import { Server } from "socket.io";

const io = new Server(4000, {
  cors: {
    origin: "*",
  },
});

console.log("Mock WebSocket server running on port 4000");

// Local copy of mock units for the server to mutate
let units = [
  { id: 'unit-001', callsign: 'Alpha-1', operationalStatus: 'ENGAGED', connectionStatus: 'CONNECTED', riskLevel: 'NONE', coordinates: { lat: 47.9120, lng: 1.8950 }, lastSeenTimestamp: Date.now() - 5_000, batteryPercentage: 87, speedKmh: 4.2, headingDegrees: 135, teamSize: 4 },
  { id: 'unit-002', callsign: 'Alpha-2', operationalStatus: 'ENGAGED', connectionStatus: 'CONNECTED', riskLevel: 'NONE', coordinates: { lat: 47.9080, lng: 1.9200 }, lastSeenTimestamp: Date.now() - 8_000, batteryPercentage: 72, speedKmh: 0, headingDegrees: 0, teamSize: 3 },
  { id: 'unit-003', callsign: 'Alpha-3', operationalStatus: 'OPERATIONAL', connectionStatus: 'CONNECTED', riskLevel: 'NONE', coordinates: { lat: 47.8850, lng: 1.8700 }, lastSeenTimestamp: Date.now() - 12_000, batteryPercentage: 95, speedKmh: 32.5, headingDegrees: 270, teamSize: 5 },
  { id: 'unit-004', callsign: 'Bravo-1', operationalStatus: 'ENGAGED', connectionStatus: 'STALE', riskLevel: 'CHEMICAL', coordinates: { lat: 47.8750, lng: 1.8850 }, lastSeenTimestamp: Date.now() - 75_000, batteryPercentage: 34, speedKmh: 1.1, headingDegrees: 45, teamSize: 6 },
  { id: 'unit-005', callsign: 'Charlie-1', operationalStatus: 'ENGAGED', connectionStatus: 'LOST', riskLevel: 'STRUCTURAL_COLLAPSE', coordinates: { lat: 47.8920, lng: 1.9100 }, lastSeenTimestamp: Date.now() - 185_000, batteryPercentage: 12, speedKmh: 0, headingDegrees: 0, teamSize: 4 },
  { id: 'unit-006', callsign: 'Delta-1', operationalStatus: 'RETURNING', connectionStatus: 'CONNECTED', riskLevel: 'NONE', coordinates: { lat: 47.8780, lng: 1.9350 }, lastSeenTimestamp: Date.now() - 3_000, batteryPercentage: 56, speedKmh: 48.0, headingDegrees: 190, teamSize: 4 }
];

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Send initial state
  socket.emit("SYNC_STATE", units);

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Broadcast a position update every 2 seconds
setInterval(() => {
  // Pick a random CONNECTED unit to update
  const connectedUnits = units.filter(u => u.connectionStatus === "CONNECTED");
  if (connectedUnits.length === 0) return;
  
  const target = connectedUnits[Math.floor(Math.random() * connectedUnits.length)];
  
  // Slightly move it
  target.coordinates.lat += (Math.random() - 0.5) * 0.005;
  target.coordinates.lng += (Math.random() - 0.5) * 0.005;
  target.lastSeenTimestamp = Date.now();
  target.speedKmh = Math.round(Math.random() * 50 * 10) / 10;
  target.batteryPercentage = Math.max(0, target.batteryPercentage - Math.floor(Math.random() * 2));

  // Broadcast update event
  io.emit("POSITION_UPDATE", target);
  
  // Randomly make a unit STALE
  if (Math.random() < 0.05) {
     const staleTarget = units[Math.floor(Math.random() * units.length)];
     if(staleTarget.connectionStatus === "CONNECTED") {
        staleTarget.connectionStatus = "STALE";
        io.emit("STATUS_UPDATE", { id: staleTarget.id, connectionStatus: "STALE" });
     }
  }

}, 2000);
