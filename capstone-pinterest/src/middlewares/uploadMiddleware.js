const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { AppError } = require('../utils/responseHelper');

const isVercel = Boolean(process.env.VERCEL);

let storage;
if (isVercel) {
  storage = multer.memoryStorage();
} else {
  const uploadDir = path.join(process.cwd(), 'public', 'images');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname) || '.jpg';
      cb(null, `pin-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
    },
  });
}

const fileFilter = (_req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedMimes.includes(file.mimetype)) {
    return cb(new AppError('Chỉ chấp nhận file ảnh (jpg, png, webp, gif)!', 400));
  }
  cb(null, true);
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});
