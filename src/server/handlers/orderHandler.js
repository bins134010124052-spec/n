const Order = require('../../models/Order');
const Cart = require('../../models/Cart');
const { sendResponse, sendError, parseBody } = require('../../utils/response');

async function getOrders(req, res) {
  try {
    const orders = await Order.getByUserId(req.user.id);
    sendResponse(res, 200, orders);
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

async function createOrder(req, res) {
  try {
    // For simplicity, create order from cart
    const cart = await Cart.getByUserId(req.user.id);
    if (cart.length === 0) {
      return sendError(res, 400, 'Cart is empty');
    }
    const products = cart.map(item => `${item.productId}:${item.quantity}`).join(',');
    const order = await Order.create({ userId: req.user.id, products });
    // Clear cart
    await Cart.clearCart(req.user.id);
    sendResponse(res, 201, order);
  } catch (error) {
    sendError(res, 400, error.message);
  }
}

module.exports = { getOrders, createOrder };