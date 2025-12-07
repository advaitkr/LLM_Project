require('dotenv').config();
const express = require('express');
const chatRouter = require('./routes/chat');
const logger = require('./utils/logger');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, now: new Date().toISOString() }));

app.use('/chat', chatRouter);

// global error handler
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
logger.info('Starting LLM proxy server...');
app.listen(PORT, () => {
  logger.info('LLM proxy server listening on port ' + PORT);
});
