const sendSuccess = (res, content, message = 'Xử lý thành công!', statusCode = 200) => {
  return res.status(statusCode).json({
    statusCode,
    message,
    content,
    dateTime: new Date().toISOString(),
  });
};

const sendError = (res, message = 'Có lỗi xảy ra!', statusCode = 400, content = null) => {
  return res.status(statusCode).json({
    statusCode,
    message,
    content,
    dateTime: new Date().toISOString(),
  });
};

class AppError extends Error {
  constructor(message, statusCode = 400, content = null) {
    super(message);
    this.statusCode = statusCode;
    this.content = content;
  }
}

module.exports = { sendSuccess, sendError, AppError };
