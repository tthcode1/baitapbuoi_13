const prisma = require('../config/prisma');
const { AppError } = require('../utils/responseHelper');
const { USER_SELECT } = require('./authService');

const getUserById = async (nguoiDungId) => {
  const id = parseInt(nguoiDungId, 10);
  if (!id) throw new AppError('ID người dùng không hợp lệ!', 400);

  const user = await prisma.nguoiDung.findUnique({
    where: { nguoiDungId: id },
    select: USER_SELECT,
  });

  if (!user) throw new AppError('Không tìm thấy người dùng!', 404);
  return user;
};

const getSavedImagesByUserId = async (nguoiDungId) => {
  const id = parseInt(nguoiDungId, 10);
  if (!id) throw new AppError('ID người dùng không hợp lệ!', 400);

  const saved = await prisma.luuAnh.findMany({
    where: { nguoiDungId: id },
    include: {
      hinhAnh: {
        include: { nguoiDung: { select: USER_SELECT } },
      },
    },
    orderBy: { ngayLuu: 'desc' },
  });

  return saved.map((item) => ({
    ...item.hinhAnh,
    ngayLuu: item.ngayLuu,
  }));
};

const getCreatedImagesByUserId = async (nguoiDungId) => {
  const id = parseInt(nguoiDungId, 10);
  if (!id) throw new AppError('ID người dùng không hợp lệ!', 400);

  return prisma.hinhAnh.findMany({
    where: { nguoiDungId: id },
    include: { nguoiDung: { select: USER_SELECT } },
    orderBy: { hinhId: 'desc' },
  });
};

const updateProfile = async (nguoiDungId, { hoTen, tuoi, anhDaiDien }) => {
  const existing = await prisma.nguoiDung.findUnique({ where: { nguoiDungId } });
  if (!existing) throw new AppError('Không tìm thấy người dùng!', 404);

  return prisma.nguoiDung.update({
    where: { nguoiDungId },
    data: {
      hoTen: hoTen ?? existing.hoTen,
      tuoi: tuoi !== undefined ? parseInt(tuoi, 10) || existing.tuoi : existing.tuoi,
      anhDaiDien: anhDaiDien ?? existing.anhDaiDien,
    },
    select: USER_SELECT,
  });
};

module.exports = {
  getUserById,
  getSavedImagesByUserId,
  getCreatedImagesByUserId,
  updateProfile,
};
