const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');
const { AppError } = require('../utils/responseHelper');

const authenticate = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Không tìm thấy access token!', 401);
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await prisma.nguoiDung.findUnique({
      where: { nguoiDungId: decoded.nguoiDungId },
    });

    if (!user) {
      throw new AppError('Người dùng không tồn tại hoặc token không hợp lệ!', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Token không hợp lệ hoặc đã hết hạn!', 401));
    }
    next(error);
  }
};

module.exports = { authenticate };
