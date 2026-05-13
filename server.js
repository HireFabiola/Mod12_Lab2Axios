// Import express library
const express = require('express');

// Import built-in path module
const path = require('path'); // Node.js 'path' module
 
// Create instance of an Express application
const app = express();

// Declare a port varibale and assign port number
const port = 1738;


// Home page route
app.get('/', (req, res) => {
 res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Contact page route
app.get('/contact', (req, res) => {
   res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});
 
// // Tell Express to use the 'express.static' middleware
// // to serve all files from the 'public' directory.
// app.use(express.static(path.join(__dirname, 'public')));
 
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});