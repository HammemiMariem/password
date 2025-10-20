// server.js

// 1. Import the built-in 'http' module
const http = require('http');

const PORT = 3000;

// 2. Create the server instance.
// The function inside 'createServer' runs every time a client (browser) makes a request.
const server = http.createServer((req, res) => {
  // Set the response header: Status 200 (OK) and tell the browser the content is HTML.
  res.writeHead(200, { 'Content-Type': 'text/html' });

  // Send the HTML content and close the connection.
  res.end('<h1>Hello Node!!!!</h1>\n');
});

// 3. Start the server and listen on the specified port.
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server.');
});