require('dotenv').config();
const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const prisma = require('../src/config/prisma');

describe('Pinterest Capstone API Integration Tests', () => {
  let token = '';
  let createdImageId = null;
  const testEmail = `test_${Date.now()}@pinterest.vn`;

  after(async () => {
    if (createdImageId) {
      await prisma.hinhAnh.deleteMany({ where: { hinhId: createdImageId } });
    }
    await prisma.nguoiDung.deleteMany({ where: { email: testEmail } });
    await prisma.$disconnect();
  });

  it('GET / & GET /swagger/ serve UI and docs', async () => {
    const home = await request(app).get('/');
    assert.equal(home.status, 200);
    assert.match(home.text, /Pinterest Capstone/);

    const docs = await request(app).get('/swagger/');
    assert.equal(docs.status, 200);
    assert.match(docs.text, /Pinterest Capstone API - Swagger Docs/);
  });

  it('POST /api/auth/register & POST /api/auth/login work', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: testEmail,
      matKhau: '123456',
      hoTen: 'Test Pinterest User',
      tuoi: 20,
    });
    assert.equal(reg.status, 200);
    assert.equal(reg.body.content.email, testEmail);
    assert.equal(reg.body.content.matKhau, undefined);

    const login = await request(app).post('/api/auth/login').send({
      email: testEmail,
      matKhau: '123456',
    });
    assert.equal(login.status, 200);
    assert.ok(login.body.content.accessToken);
    token = login.body.content.accessToken;
  });

  it('Trang chủ: GET /api/images & GET /api/images/search', async () => {
    const list = await request(app).get('/api/images');
    assert.equal(list.status, 200);
    assert.ok(list.body.content.length >= 6);

    const search = await request(app).get('/api/images/search?tenHinh=Kyoto');
    assert.equal(search.status, 200);
    assert.ok(search.body.content.some((i) => i.tenHinh.includes('Kyoto')));
  });

  it('Trang chi tiết: detail, comments, save check & toggle, post comment', async () => {
    const detail = await request(app).get('/api/images/1');
    assert.equal(detail.status, 200);
    assert.ok(detail.body.content.nguoiDung);

    const checkBefore = await request(app)
      .get('/api/images/1/saved')
      .set('Authorization', `Bearer ${token}`);
    assert.equal(checkBefore.status, 200);
    assert.equal(checkBefore.body.content.daLuu, false);

    const toggleSave = await request(app)
      .post('/api/images/1/save')
      .set('Authorization', `Bearer ${token}`);
    assert.equal(toggleSave.status, 200);
    assert.equal(toggleSave.body.content.daLuu, true);

    const addComment = await request(app)
      .post('/api/comments')
      .set('Authorization', `Bearer ${token}`)
      .send({ hinhId: 1, noiDung: 'Bình luận test tự động!' });
    assert.equal(addComment.status, 200);

    const comments = await request(app).get('/api/comments/1');
    assert.equal(comments.status, 200);
    assert.ok(comments.body.content.some((c) => c.noiDung === 'Bình luận test tự động!'));
  });

  it('Trang quản lý ảnh: user info, saved, created, create & delete image', async () => {
    const me = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${token}`);
    assert.equal(me.status, 200);
    const userId = me.body.content.nguoiDungId;

    const createImg = await request(app)
      .post('/api/images')
      .set('Authorization', `Bearer ${token}`)
      .field('tenHinh', 'Ảnh Test Tự Động')
      .field('moTa', 'Mô tả test')
      .field('duongDan', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800');
    assert.equal(createImg.status, 200);
    createdImageId = createImg.body.content.hinhId;

    const saved = await request(app).get(`/api/users/${userId}/saved-images`);
    assert.equal(saved.status, 200);
    assert.ok(saved.body.content.length >= 1);

    const created = await request(app).get(`/api/users/${userId}/created-images`);
    assert.equal(created.status, 200);
    assert.ok(created.body.content.some((i) => i.hinhId === createdImageId));

    const del = await request(app)
      .delete(`/api/images/${createdImageId}`)
      .set('Authorization', `Bearer ${token}`);
    assert.equal(del.status, 200);
    createdImageId = null;
  });
});
