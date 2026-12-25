const path = require('path');
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger.json');
const apiRoutes = require('./routes');
const errorHandler = require('./middlewares/errorMiddleware');
const { sendError } = require('./utils/responseHelper');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/images', express.static(path.join(process.cwd(), 'public', 'images')));
app.use(express.static(path.join(process.cwd(), 'public')));

app.get('/postman_collection.json', (_req, res) => {
  res.sendFile(path.join(process.cwd(), 'postman_collection.json'));
});

const swaggerOptions = {
  customSiteTitle: 'Pinterest Capstone API - Swagger Docs',
  customCss: `
    .swagger-ui .topbar { background: #111827; border-bottom: 2px solid #e60023; }
    .swagger-ui .topbar .download-url-wrapper { display: none; }
    .swagger-ui .info .title { color: #e60023; font-weight: 800; }
  `,
  ...(process.env.VERCEL
    ? {
        customCssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.11.0/swagger-ui.min.css',
        customJs: [
          'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.11.0/swagger-ui-bundle.js',
          'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.11.0/swagger-ui-standalone-preset.js',
        ],
      }
    : {}),
};

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions));
app.use('/api', apiRoutes);

app.get('/', (_req, res) => {
  res.sendFile(path.join(process.cwd(), 'public', 'index.html'));
});

app.use((_req, res) => {
  sendError(res, 'Đường dẫn API không tồn tại!', 404);
});

app.use(errorHandler);

module.exports = app;
