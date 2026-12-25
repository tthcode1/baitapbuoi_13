const imageService = require('../services/imageService');
const { sendSuccess } = require('../utils/responseHelper');

const getAllImages = async (_req, res, next) => {
  try {
    const data = await imageService.getAllImages();
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const searchImages = async (req, res, next) => {
  try {
    const data = await imageService.searchImagesByName(req.query.tenHinh || '');
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const getImageDetail = async (req, res, next) => {
  try {
    const data = await imageService.getImageDetail(req.params.hinhId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const checkImageSaved = async (req, res, next) => {
  try {
    const data = await imageService.checkImageSaved(req.params.hinhId, req.user.nguoiDungId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const toggleSaveImage = async (req, res, next) => {
  try {
    const data = await imageService.toggleSaveImage(req.params.hinhId, req.user.nguoiDungId);
    return sendSuccess(res, data, data.daLuu ? 'Đã lưu ảnh!' : 'Đã bỏ lưu ảnh!');
  } catch (error) {
    next(error);
  }
};

const createImage = async (req, res, next) => {
  try {
    const data = await imageService.createImage(req.body, req.file, req, req.user.nguoiDungId);
    return sendSuccess(res, data, 'Thêm ảnh thành công!');
  } catch (error) {
    next(error);
  }
};

const deleteImage = async (req, res, next) => {
  try {
    const data = await imageService.deleteImage(req.params.hinhId, req.user.nguoiDungId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllImages,
  searchImages,
  getImageDetail,
  checkImageSaved,
  toggleSaveImage,
  createImage,
  deleteImage,
};
