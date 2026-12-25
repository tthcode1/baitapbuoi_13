const commentService = require('../services/commentService');
const { sendSuccess } = require('../utils/responseHelper');

const getCommentsByImageId = async (req, res, next) => {
  try {
    const data = await commentService.getCommentsByImageId(req.params.hinhId);
    return sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
};

const createComment = async (req, res, next) => {
  try {
    const data = await commentService.createComment(req.body, req.user.nguoiDungId);
    return sendSuccess(res, data, 'Bình luận thành công!');
  } catch (error) {
    next(error);
  }
};

module.exports = { getCommentsByImageId, createComment };
