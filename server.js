// Import express
const express = require('express');

// Create an Express app
const app = express();

// Define the port
const PORT = 3000;

// Serve static files from the 'public' folder
app.use(express.static('public'));

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});