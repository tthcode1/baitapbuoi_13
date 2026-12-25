const prisma = require('../config/prisma');
const { AppError } = require('../utils/responseHelper');
const { USER_SELECT } = require('./authService');

const getCommentsByImageId = async (hinhId) => {
  const id = parseInt(hinhId, 10);
  if (!id) throw new AppError('ID ảnh không hợp lệ!', 400);

  return prisma.binhLuan.findMany({
    where: { hinhId: id },
    include: { nguoiDung: { select: USER_SELECT } },
    orderBy: { ngayBinhLuan: 'desc' },
  });
};

const createComment = async ({ hinhId, noiDung }, nguoiDungId) => {
  const id = parseInt(hinhId, 10);
  if (!id || !noiDung || !noiDung.trim()) {
    throw new AppError('Vui lòng nhập đầy đủ hinhId và noiDung!', 400);
  }

  const image = await prisma.hinhAnh.findUnique({ where: { hinhId: id } });
  if (!image) throw new AppError('Không tìm thấy hình ảnh!', 404);

  return prisma.binhLuan.create({
    data: {
      hinhId: id,
      nguoiDungId,
      noiDung: noiDung.trim(),
    },
    include: { nguoiDung: { select: USER_SELECT } },
  });
};

module.exports = { getCommentsByImageId, createComment };
