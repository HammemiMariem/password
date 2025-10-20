const fs = require('fs');

const FILENAME = 'welcome.txt';
const CONTENT = 'Hello Node';
fs.writeFile(FILENAME, CONTENT, (err) => {
  if (err) {
    return console.error("Error creating file:", err);
  }
  console.log(`SUCCESS: File '${FILENAME}' created and written.`);
   fs.readFile(FILENAME, 'utf8', (readErr, data) => {
    if (readErr) {
      return console.error("Error reading file:", readErr);
    }
    console.log(`SUCCESS: File '${FILENAME}' read.`);
    console.log("File Content:", data);
  });
});