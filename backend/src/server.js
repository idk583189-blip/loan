require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const pino = require('pino');
const logger = pino();

const applications = require('./routes/applications');
const admin = require('./routes/admin');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());
app.use(
  rateLimit({ windowMs: 60_000, max: 100, message: 'Too many requests, please try again later.' })
);

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/applications', applications);
app.use('/api/admin', admin);

const port = process.env.PORT || 4000;
app.listen(port, () => logger.info(`Backend listening on ${port}`));
