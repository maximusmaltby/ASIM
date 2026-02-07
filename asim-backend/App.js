// ASIM Backend Server
// This server provides data to the ASIM dashboard frontend.
// It acts as a bridge, fetching data from the Python analytics engine.

const express = require('express');
const cors = require('cors');
const axios = require('axios');

// Initialize the express app
const app = express();
const port = 3001;

// Configuration
const PYTHON_ANALYTICS_API = 'http://127.0.0.1:5000/get-data';

// Middleware
app.use(cors());
// Enable the express app to parse JSON formatted request bodies.
app.use(express.json());


// API Endpoints

// A root endpoint to confirm the server is running
app.get('/', (req, res) => {
  res.send('ASIM Backend Server is running. It connects to the Python Analytics Engine.');
});

// Endpoint to get all dashboard data at once
app.get('/api/dashboard-data', async (req, res) => {
  try {
    // Make a GET request to the Python Flask server
    console.log(`Fetching data from Python Analytics Engine at ${PYTHON_ANALYTICS_API}`);
    const response = await axios.get(PYTHON_ANALYTICS_API);

    // Forward the data received from the Python service to the frontend client.
    res.json(response.data);

  } catch (error) {
    // Error handling
    console.error('Error fetching data from Python analytics engine:', error.message);
    res.status(500).json({ 
        message: 'Failed to fetch data from the analytics engine.',
        error: error.message 
    });
  }
});

// Start the server and listen for incoming requests on the specified port.
app.listen(port, () => {
  console.log(`ASIM backend server listening at http://localhost:${port}`);
  console.log('This server will forward requests to the Python engine.');
});
