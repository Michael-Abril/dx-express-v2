const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.json({ app: 'dx-express-v2', status: 'ok', ts: new Date().toISOString() }));
app.get('/health', (req, res) => res.status(200).json({ healthy: true }));
app.listen(PORT, () => console.log(`Running on ${PORT}`));
