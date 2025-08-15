const { ApiResponse } = require('../utils/ApiResponse');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const payload = {
    message: err.message || 'Internal Server Error',
  };
  // Optional: include stack in development
  if (process.env.NODE_ENV === 'development') {
    payload.stack = err.stack;
  }
  res.status(status).json(ApiResponse.fail(payload.message, status, payload));
};

module.exports = { errorHandler };
