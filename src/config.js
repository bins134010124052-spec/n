const path = require('path');

const config = {
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET || 'default-secret-key',
  DATA_DIR: path.join(__dirname, 'data'),
};

module.exports = config;