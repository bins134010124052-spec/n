const User = require('../../models/User');
const { sendError } = require('../../utils/response');

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendError(res, 401, 'Authorization header required');
  }
  const token = authHeader.substring(7);
  const payload = await User.verifyToken(token);
  if (!payload) {
    return sendError(res, 401, 'Invalid token');
  }
  req.user = payload;
  next();
}

function adminMiddleware(req, res, next) {
  if (req.user.role !== 'admin') {
    return sendError(res, 403, 'Admin access required');
  }
  next();
}

module.exports = { authMiddleware, adminMiddleware };