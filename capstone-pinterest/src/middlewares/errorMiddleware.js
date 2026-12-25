const { sendError } = require('../utils/responseHelper');

const errorHandler = (err, _req, res, _next) => {
  if (err.name === 'MulterError') {
    return sendError(res, `Lỗi upload file: ${err.message}`, 400);
  }
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Lỗi hệ thống!';
  return sendError(res, message, statusCode, err.content || null);
};

module.exports = errorHandler;
