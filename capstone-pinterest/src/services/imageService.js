const prisma = require('../config/prisma');
const { AppError } = require('../utils/responseHelper');
const { USER_SELECT } = require('./authService');

const buildImageUrl = (file, req, fallbackUrl) => {
  if (file) {
    if (file.buffer) {
      return `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
    }
    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    return `${baseUrl}/images/${file.filename}`;
  }
  return fallbackUrl || '';
};

const getAllImages = async () => {
  return prisma.hinhAnh.findMany({
    include: { nguoiDung: { select: USER_SELECT } },
    orderBy: { hinhId: 'desc' },
  });
};

const searchImagesByName = async (tenHinh = '') => {
  return prisma.hinhAnh.findMany({
    where: {
      tenHinh: { contains: tenHinh.trim() },
    },
    include: { nguoiDung: { select: USER_SELECT } },
    orderBy: { hinhId: 'desc' },
  });
};

const getImageDetail = async (hinhId) => {
  const id = parseInt(hinhId, 10);
  if (!id) throw new AppError('ID ảnh không hợp lệ!', 400);

  const image = await prisma.hinhAnh.findUnique({
    where: { hinhId: id },
    include: { nguoiDung: { select: USER_SELECT } },
  });

  if (!image) throw new AppError('Không tìm thấy hình ảnh!', 404);
  return image;
};

const checkImageSaved = async (hinhId, nguoiDungId) => {
  const id = parseInt(hinhId, 10);
  if (!id) throw new AppError('ID ảnh không hợp lệ!', 400);

  const saved = await prisma.luuAnh.findUnique({
    where: {
      nguoiDungId_hinhId: { nguoiDungId, hinhId: id },
    },
  });

  return {
    hinhId: id,
    daLuu: Boolean(saved),
    ngayLuu: saved ? saved.ngayLuu : null,
  };
};

const toggleSaveImage = async (hinhId, nguoiDungId) => {
  const id = parseInt(hinhId, 10);
  if (!id) throw new AppError('ID ảnh không hợp lệ!', 400);

  const image = await prisma.hinhAnh.findUnique({ where: { hinhId: id } });
  if (!image) throw new AppError('Không tìm thấy hình ảnh!', 404);

  const existing = await prisma.luuAnh.findUnique({
    where: { nguoiDungId_hinhId: { nguoiDungId, hinhId: id } },
  });

  if (existing) {
    await prisma.luuAnh.delete({
      where: { nguoiDungId_hinhId: { nguoiDungId, hinhId: id } },
    });
    return { hinhId: id, daLuu: false };
  }

  const created = await prisma.luuAnh.create({
    data: { nguoiDungId, hinhId: id },
  });
  return { hinhId: id, daLuu: true, ngayLuu: created.ngayLuu };
};

const createImage = async ({ tenHinh, moTa = '', duongDan }, file, req, nguoiDungId) => {
  const imageUrl = buildImageUrl(file, req, duongDan);
  if (!tenHinh || !imageUrl) {
    throw new AppError('Vui lòng nhập tên hình và chọn file hoặc đường dẫn ảnh!', 400);
  }

  return prisma.hinhAnh.create({
    data: {
      tenHinh,
      moTa,
      duongDan: imageUrl,
      nguoiDungId,
    },
    include: { nguoiDung: { select: USER_SELECT } },
  });
};

const deleteImage = async (hinhId, nguoiDungId) => {
  const id = parseInt(hinhId, 10);
  if (!id) throw new AppError('ID ảnh không hợp lệ!', 400);

  const image = await prisma.hinhAnh.findUnique({ where: { hinhId: id } });
  if (!image) throw new AppError('Không tìm thấy hình ảnh!', 404);

  if (image.nguoiDungId !== nguoiDungId) {
    throw new AppError('Bạn không có quyền xóa ảnh của người khác!', 403);
  }

  await prisma.hinhAnh.delete({ where: { hinhId: id } });
  return 'Xóa ảnh thành công!';
};

module.exports = {
  getAllImages,
  searchImagesByName,
  getImageDetail,
  checkImageSaved,
  toggleSaveImage,
  createImage,
  deleteImage,
};
