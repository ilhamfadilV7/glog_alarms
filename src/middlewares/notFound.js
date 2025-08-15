const { ApiResponse } = require('../utils/ApiResponse');

const notFound = (req, res, next) => {
  res.status(404).json(ApiResponse.fail('Route not found', 404));
};

module.exports = { notFound };
