// test.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('✅ Test server is running!');
});

app.listen(5003, '0.0.0.0', () => {
  console.log('✅ Test server running on http://0.0.0.0:5003');
});
