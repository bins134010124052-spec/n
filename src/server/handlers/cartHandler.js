const Cart = require('../../models/Cart');
const Product = require('../../models/Product');
const { sendResponse, sendError, parseBody } = require('../../utils/response');

async function getCart(req, res) {
  try {
    const cart = await Cart.getByUserId(req.user.id);
    // Enrich with product details
    const enrichedCart = await Promise.all(cart.map(async item => {
      const product = await Product.getById(item.productId);
      return { ...item, product };
    }));
    sendResponse(res, 200, enrichedCart);
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

async function addToCart(req, res) {
  try {
    const { productId, quantity } = await parseBody(req);
    if (!productId || !quantity) {
      return sendError(res, 400, 'Product ID and quantity are required');
    }
    const cart = await Cart.addItem(req.user.id, parseInt(productId), parseInt(quantity));
    sendResponse(res, 200, cart);
  } catch (error) {
    sendError(res, 400, error.message);
  }
}

module.exports = { getCart, addToCart };