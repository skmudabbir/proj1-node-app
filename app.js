const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/', (_req, res) => res.send('Hello from Node.js app!'));
app.listen(port, () => console.log(`App listening at http://localhost:${port}`));
