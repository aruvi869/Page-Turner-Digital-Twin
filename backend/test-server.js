const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('✅ Test server working on 0.0.0.0!');
});

const PORT = 5004;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Test server listening on http://0.0.0.0:${PORT}`);
});
