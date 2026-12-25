const userService = require('../services/userService');
const { sendSuccess } = require('../utils/responseHelper');

const getMe = async (req, res, next) => {
  try {
    const data = await userService.getUserById(req.user.nguoiDungId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const data = await userService.getUserById(req.params.nguoiDungId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const getSavedImages = async (req, res, next) => {
  try {
    const data = await userService.getSavedImagesByUserId(req.params.nguoiDungId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const getCreatedImages = async (req, res, next) => {
  try {
    const data = await userService.getCreatedImagesByUserId(req.params.nguoiDungId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const data = await userService.updateProfile(req.user.nguoiDungId, req.body);
    return sendSuccess(res, data, 'Cập nhật thông tin thành công!');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMe,
  getUserById,
  getSavedImages,
  getCreatedImages,
  updateMe,
};
