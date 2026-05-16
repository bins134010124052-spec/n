const url = require('url');
const authHandler = require('../handlers/authHandler');
const productHandler = require('../handlers/productHandler');
const cartHandler = require('../handlers/cartHandler');
const orderHandler = require('../handlers/orderHandler');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

function routeRequest(req, res) {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  if (path.startsWith('/api/auth')) {
    if (path === '/api/auth/register' && method === 'POST') {
      return authHandler.register(req, res);
    }
    if (path === '/api/auth/login' && method === 'POST') {
      return authHandler.login(req, res);
    }
    if (path === '/api/auth/profile' && method === 'GET') {
      return authMiddleware(req, res, () => authHandler.profile(req, res));
    }
  }

  if (path.startsWith('/api/products')) {
    if (path === '/api/products' && method === 'GET') {
      return productHandler.getProducts(req, res);
    }
    if (path === '/api/products' && method === 'POST') {
      return authMiddleware(req, res, () => adminMiddleware(req, res, () => productHandler.createProduct(req, res)));
    }
    const productIdMatch = path.match(/^\/api\/products\/(\d+)$/);
    if (productIdMatch) {
      const id = productIdMatch[1];
      if (method === 'GET') {
        return productHandler.getProduct(req, res, id);
      }
      if (method === 'PUT') {
        return authMiddleware(req, res, () => adminMiddleware(req, res, () => productHandler.updateProduct(req, res, id)));
      }
      if (method === 'DELETE') {
        return authMiddleware(req, res, () => adminMiddleware(req, res, () => productHandler.deleteProduct(req, res, id)));
      }
    }
  }

  if (path === '/api/cart' && method === 'GET') {
    return authMiddleware(req, res, () => cartHandler.getCart(req, res));
  }
  if (path === '/api/cart/add' && method === 'POST') {
    return authMiddleware(req, res, () => cartHandler.addToCart(req, res));
  }

  if (path === '/api/orders' && method === 'GET') {
    return authMiddleware(req, res, () => orderHandler.getOrders(req, res));
  }
  if (path === '/api/orders' && method === 'POST') {
    return authMiddleware(req, res, () => orderHandler.createOrder(req, res));
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
}

module.exports = routeRequest;