const express = require('express');
const cors = require('cors');

const mixController = require('./controllers/mix.controller');
const windowController = require('./controllers/window.controller');

const app = express();
app.use(cors());
app.use(express.json());

if (typeof mixController === 'function') {
  app.use('/api/mix', mixController);
}

if (typeof windowController === 'function') {
  app.use('/api/window', windowController);
}

module.exports = app;
