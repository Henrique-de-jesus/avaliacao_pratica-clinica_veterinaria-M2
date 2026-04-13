const express = require('express');
const app = express();
const routes = require('./src/routes/index.routes');

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});
app.use(routes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`[SERVIDOR]: Clínica Veterinária online em http://localhost:${PORT}`);
});