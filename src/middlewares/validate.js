const createError = require('http-errors');

const validate = (schema) => (req, res, next) => {
  const options = { abortEarly: false, allowUnknown: true, stripUnknown: true };
  const { error, value } = schema.validate(req.body, options);
  if (error) {
    const details = error.details.map(d => d.message);
    return next(createError(422, 'Validation error', { details }));
  }
  req.body = value;
  return next();
};

module.exports = { validate };
