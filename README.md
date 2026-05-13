# The Daily Grind - Fun Fact API
## Project Overview
The Daily Grind coffee shop wanted to expand its Express server by adding a “Fun Fact of the Day” feature for a digital screen in the shop.

This project creates an Express API endpoint that fetches a random fun fact from an external public API and returns only the useful part of the response to the client.

The goal of this lab was to practice building an Express server that communicates with an external API using `axios`.


## Learning Objectives
This project demonstrates how to:
- Create an Express server
- Use `axios` to make a GET request to an external API
- Create a custom API endpoint
- Extract specific data from an external API response
- Return a clean JSON response to the client
- Handle errors with a `try...catch` block


## Technologies Used
- Node.js
- Express.js
- Axios
- JavaScript
- HTML/CSS

-
## Installation
Clone or download the project, then install the required dependencies:

```bash
npm install

If starting from scratch:

npm init -y
npm install express axios
Running the Server

Start the server with:

node server.js

The server will run at:

http://localhost:3000
API Route
GET /api/fun-fact

This route makes a request to the Useless Facts API:

https://uselessfacts.jsph.pl/api/v2/facts/random

The external API returns a larger object, but this project only sends the fact text back to the client.

Example Response
{
  "fact": "A standard deck of cards is a calendar..."
}
Example Route Code
app.get('/api/fun-fact', async (req, res) => {
  try {
    const response = await axios.get(
      'https://uselessfacts.jsph.pl/api/v2/facts/random'
    );

    const data = response.data;

    res.json({
      fact: data.text
    });

  } catch (error) {
    console.error('Error fetching fun fact:', error.message);

    res.status(500).json({
      error: 'Could not fetch fun fact'
    });
  }
});

Reflection Questions
1. Why was it important to re-format the data from the Useless Facts API before sending it to your own client?
It was important to re-format the data because the external API returned more information than the client needed. The full response included fields such as id, source, source_url, language, and permalink. For this project, the client only needed the actual fact text.
By extracting only the text property and returning it as fact, the API response became cleaner and easier for the frontend to use.

2. What are the benefits of an API providing a clean, minimal response?
A clean, minimal API response is easier to understand, easier to work with, and more efficient. The client does not have to sort through unnecessary data.
It also creates a better separation of responsibilities. The backend controls how the external data is shaped, while the frontend receives only what it needs to display.
A minimal response can also improve performance because less data is being sent over the network.

3. In the catch block, why is it better to send a generic error message to the client instead of the actual error object from axios?
It is better to send a generic error message because the full Axios error object may contain technical details that the client does not need to see. It could include information about the server, request configuration, headers, or other internal details.
Sending a simple message like:
{
  "error": "Could not fetch fun fact"
}
keeps the response user-friendly and avoids exposing unnecessary internal information.
The detailed error can still be logged in the server console for debugging.

4. How might you modify this application to get a fact in a different language if the external API supported it?
If the external API supported a language query parameter, I could add a query parameter to my own route and pass it into the external API request.
For example:
app.get('/api/fun-fact', async (req, res) => {
  try {
    const language = req.query.language || 'en';
    const response = await axios.get(
      `https://uselessfacts.jsph.pl/api/v2/facts/random?language=${language}`
    );

    res.json({
      fact: response.data.text
    });

  } catch (error) {
    res.status(500).json({
      error: 'Could not fetch fun fact'
    });
  }
});
Then the client could request:
http://localhost:3000/api/fun-fact?language=de
This would allow the app to request a fact in German if the external API supported that language.

Summary
This project helped reinforce how an Express server can act as a middle layer between a frontend client and an external API. Instead of sending the full external API response directly to the client, the server extracts only the needed data and returns it in a clean, simple format.