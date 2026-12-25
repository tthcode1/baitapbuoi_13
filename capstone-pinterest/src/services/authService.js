const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');
const { AppError } = require('../utils/responseHelper');

const USER_SELECT = {
  nguoiDungId: true,
  email: true,
  hoTen: true,
  tuoi: true,
  anhDaiDien: true,
};

const register = async ({ email, matKhau, hoTen, tuoi = 18 }) => {
  if (!email || !matKhau || !hoTen) {
    throw new AppError('Vui lòng nhập đầy đủ email, mật khẩu và họ tên!', 400);
  }

  const existing = await prisma.nguoiDung.findUnique({ where: { email } });
  if (existing) {
    throw new AppError('Email đã được đăng ký!', 400);
  }

  const hashedPassword = await bcrypt.hash(matKhau, 10);
  return prisma.nguoiDung.create({
    data: {
      email,
      matKhau: hashedPassword,
      hoTen,
      tuoi: parseInt(tuoi, 10) || 18,
    },
    select: USER_SELECT,
  });
};

const login = async ({ email, matKhau }) => {
  if (!email || !matKhau) {
    throw new AppError('Vui lòng nhập đầy đủ email và mật khẩu!', 400);
  }

  const user = await prisma.nguoiDung.findUnique({ where: { email } });
  if (!user) {
    throw new AppError('Email hoặc mật khẩu không đúng!', 401);
  }

  const isValid = await bcrypt.compare(matKhau, user.matKhau);
  if (!isValid) {
    throw new AppError('Email hoặc mật khẩu không đúng!', 401);
  }

  const accessToken = jwt.sign(
    { nguoiDungId: user.nguoiDungId, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  return {
    nguoiDungId: user.nguoiDungId,
    email: user.email,
    hoTen: user.hoTen,
    tuoi: user.tuoi,
    anhDaiDien: user.anhDaiDien,
    accessToken,
  };
};

module.exports = { register, login, USER_SELECT };
