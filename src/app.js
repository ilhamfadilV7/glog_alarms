const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');

const { notFound } = require('./middlewares/notFound');
const { errorHandler } = require('./middlewares/errorHandler');
const routes = require('./routes');
const { ApiResponse } = require('./utils/ApiResponse');

const app = express();

// Core middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Logger (skip in test)
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Health check
app.get('/health', (req, res) => {
  res.json(ApiResponse.success({ uptime: process.uptime() }, 'OK'));
});

// API routes
app.use('/api/v1', routes);

// 404 + Error handler
app.use(notFound);
app.use(errorHandler);

module.exports = app;
