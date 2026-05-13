// DEPENDENCIES
// Import express library
const express = require('express');
// Import axios library
const axios = require('axios');
// Import built-in path module
const path = require('path'); // Node.js 'path' module
// Create instance of an Express application
const app = express();
// Declare a port varibale and assign port number
const port = 1738;

// MIDDLEWARE


// ROUTES
// Home page route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Contact page route
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

app.get('/funfact', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'public', 'funfact.html')
    );
});


// Fun fact page route
app.get('/api/fun-fact', async (req, res) => {
    try {
        // 2. Await the axios GET request.
        const response = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random');

        // 3. The data is already parsed and available in `response.data`.
        const data = response.data;

        // send data as json rather than plain text
        res.json({
            fact: data.text
        });

    } catch (error) {
        // 4. This single catch block handles everything:
        //    - Network errors (can't connect)
        //    - HTTP status errors (404, 500, etc.)
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            console.error('API Error:', error.response.status, error.response.data);
            res.status(error.response.status).json({ message: 'Error fetching data from external API.' });
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error('Network Error:', error.message);
            res.status(500).json({ message: 'A network error occurred.' });
        }
    }
});


// PORT
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});