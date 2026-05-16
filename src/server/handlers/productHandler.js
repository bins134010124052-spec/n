const Product = require('../../models/Product');
const { sendResponse, sendError, parseBody, parseQuery } = require('../../utils/response');

async function getProducts(req, res) {
  try {
    const query = parseQuery(req.url);
    let products = await Product.getAll();
    if (query.search) {
      products = await Product.search(query.search);
    }
    if (query.category) {
      products = products.filter(p => p.category === query.category);
    }
    if (query.limit) {
      products = products.slice(0, parseInt(query.limit));
    }
    sendResponse(res, 200, products);
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

async function getProduct(req, res, id) {
  try {
    const product = await Product.getById(parseInt(id));
    if (!product) {
      return sendError(res, 404, 'Product not found');
    }
    sendResponse(res, 200, product);
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

async function createProduct(req, res) {
  try {
    const { name, price, stock, category } = await parseBody(req);
    if (!name || !price || !stock || !category) {
      return sendError(res, 400, 'Name, price, stock, and category are required');
    }
    const product = await Product.create({ name, price: parseFloat(price), stock: parseInt(stock), category });
    sendResponse(res, 201, product);
  } catch (error) {
    sendError(res, 400, error.message);
  }
}

async function updateProduct(req, res, id) {
  try {
    const updateData = await parseBody(req);
    const product = await Product.update(parseInt(id), updateData);
    if (!product) {
      return sendError(res, 404, 'Product not found');
    }
    sendResponse(res, 200, product);
  } catch (error) {
    sendError(res, 400, error.message);
  }
}

async function deleteProduct(req, res, id) {
  try {
    const deleted = await Product.delete(parseInt(id));
    if (!deleted) {
      return sendError(res, 404, 'Product not found');
    }
    sendResponse(res, 200, { message: 'Product deleted' });
  } catch (error) {
    sendError(res, 500, error.message);
  }
}

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };