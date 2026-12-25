const authService = require('../services/authService');
const { sendSuccess } = require('../utils/responseHelper');

const register = async (req, res, next) => {
  try {
    const data = await authService.register(req.body);
    return sendSuccess(res, data, 'Đăng ký thành công!');
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const data = await authService.login(req.body);
    return sendSuccess(res, data, 'Đăng nhập thành công!');
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
