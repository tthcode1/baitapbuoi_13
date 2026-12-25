require('dotenv').config();
const bcrypt = require('bcryptjs');
const prisma = require('../src/config/prisma');

async function main() {
  const existingUsers = await prisma.nguoiDung.count();
  if (existingUsers > 0) {
    console.log('Database đã có dữ liệu.');
    return;
  }

  const hashedPassword = await bcrypt.hash('123456', 10);

  const user1 = await prisma.nguoiDung.create({
    data: {
      email: 'hung@pinterest.vn',
      matKhau: hashedPassword,
      hoTen: 'Thái Thanh Hùng',
      tuoi: 22,
      anhDaiDien: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
    },
  });

  const user2 = await prisma.nguoiDung.create({
    data: {
      email: 'linh@pinterest.vn',
      matKhau: hashedPassword,
      hoTen: 'Nguyễn Mỹ Linh',
      tuoi: 21,
      anhDaiDien: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    },
  });

  const imagesData = [
    {
      tenHinh: 'Minimalist Workspace Setup',
      duongDan: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      moTa: 'Góc làm việc tối giản với ánh sáng tự nhiên và laptop.',
      nguoiDungId: user1.nguoiDungId,
    },
    {
      tenHinh: 'Kyoto Autumn Temple',
      duongDan: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
      moTa: 'Mùa thu lá đỏ tại Kyoto, Nhật Bản.',
      nguoiDungId: user1.nguoiDungId,
    },
    {
      tenHinh: 'Neon Cyber Street',
      duongDan: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800',
      moTa: 'Phố đêm ánh đèn neon phong cách cyberpunk.',
      nguoiDungId: user2.nguoiDungId,
    },
    {
      tenHinh: 'Matcha Latte Art',
      duongDan: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800',
      moTa: 'Ly matcha latte buổi sáng thư giãn.',
      nguoiDungId: user2.nguoiDungId,
    },
    {
      tenHinh: 'Modern Brutalist Architecture',
      duongDan: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800',
      moTa: 'Thiết kế nội thất hiện đại với tông màu ấm.',
      nguoiDungId: user1.nguoiDungId,
    },
    {
      tenHinh: 'Alpine Sunrise Peaks',
      duongDan: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      moTa: 'Bình minh trên đỉnh núi tuyết.',
      nguoiDungId: user2.nguoiDungId,
    },
  ];

  const createdImages = [];
  for (const img of imagesData) {
    createdImages.push(await prisma.hinhAnh.create({ data: img }));
  }

  await prisma.binhLuan.createMany({
    data: [
      {
        nguoiDungId: user2.nguoiDungId,
        hinhId: createdImages[0].hinhId,
        noiDung: 'Góc setup nhìn gọn gàng và truyền cảm hứng quá!',
      },
      {
        nguoiDungId: user1.nguoiDungId,
        hinhId: createdImages[2].hinhId,
        noiDung: 'Màu ánh sáng đêm đẹp xuất sắc.',
      },
    ],
  });

  await prisma.luuAnh.createMany({
    data: [
      { nguoiDungId: user1.nguoiDungId, hinhId: createdImages[2].hinhId },
      { nguoiDungId: user2.nguoiDungId, hinhId: createdImages[0].hinhId },
    ],
  });

  console.log('Seed dữ liệu Pinterest thành công!');
}

main()
  .catch((err) => {
    console.error('Seed thất bại:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
