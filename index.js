const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const folderPath = path.join(__dirname, 'files');

// Ensure the files folder exists
if (!fs.existsSync(folderPath)) {
  fs.mkdirSync(folderPath);
}

// 1. Write API endpoint which will create a text file in a particular folder
app.post('/create-file', (req, res) => {
  const date = new Date();
  
  // Content of the file should be the current timestamp
  const timestamp = date.toString(); 
  
  // The filename should be current date-time.txt
  // Creating a safe format for filename: DD-MM-YYYY_HH-mm-ss
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  const filename = `${day}-${month}-${year}_${hours}-${minutes}-${seconds}.txt`;
  const filePath = path.join(folderPath, filename);

  fs.writeFile(filePath, timestamp, (err) => {
    if (err) {
      console.error('Error writing file:', err);
      return res.status(500).json({ message: 'Error creating file' });
    }
    res.status(201).json({ message: 'File created successfully', filename });
  });
});

// 2. Write API endpoint to retrieve all the text files in that particular folder
app.get('/get-files', (req, res) => {
  fs.readdir(folderPath, (err, files) => {
    if (err) {
      console.error('Error reading directory:', err);
      return res.status(500).json({ message: 'Error retrieving files' });
    }
    
    // Filter only .txt files
    const textFiles = files.filter(file => path.extname(file) === '.txt');
    res.status(200).json({ files: textFiles });
  });
});

app.get('/', (req, res) => {
  res.send('Welcome to the NodeJS File System API');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
