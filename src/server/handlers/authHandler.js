const User = require('../../models/User');
const { sendResponse, sendError, parseBody } = require('../../utils/response');

async function register(req, res) {
  try {
    const { name, email, password } = await parseBody(req);
    if (!name || !email || !password) {
      return sendError(res, 400, 'Name, email, and password are required');
    }
    const user = await User.create({ name, email, password });
    const token = await User.generateToken(user);
    sendResponse(res, 201, { user: { id: user.id, name: user.name, email: user.email }, token });
  } catch (error) {
    sendError(res, 400, error.message);
  }
}

async function login(req, res) {
  try {
    const { email, password } = await parseBody(req);
    if (!email || !password) {
      return sendError(res, 400, 'Email and password are required');
    }
    const user = await User.authenticate(email, password);
    if (!user) {
      return sendError(res, 401, 'Invalid credentials');
    }
    const token = await User.generateToken(user);
    sendResponse(res, 200, { user: { id: user.id, name: user.name, email: user.email }, token });
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

async function profile(req, res) {
  try {
    const user = await User.getById(req.user.id);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }
    sendResponse(res, 200, { id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

module.exports = { register, login, profile };