const prismaConfig = require('./prisma/config');

module.exports = {
  // other config...
  experimental: {
    // other experimental config...
    prisma: prismaConfig,
  },
};