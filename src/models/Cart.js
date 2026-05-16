const fs = require('fs').promises;
const path = require('path');
const { DATA_DIR } = require('../config');
const Product = require('./Product');

class Cart {
  static async getAll() {
    const data = await fs.readFile(path.join(DATA_DIR, 'cart.json'), 'utf8');
    return JSON.parse(data);
  }

  static async getByUserId(userId) {
    const cart = await this.getAll();
    return cart.filter(item => item.userId === userId);
  }

  static async addItem(userId, productId, quantity) {
    const cart = await this.getAll();
    const product = await Product.getById(productId);
    if (!product) throw new Error('Product not found');

    const existingItem = cart.find(item => item.userId === userId && item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ userId, productId, quantity });
    }
    await fs.writeFile(path.join(DATA_DIR, 'cart.json'), JSON.stringify(cart, null, 2));
    return cart.filter(item => item.userId === userId);
  }

  static async removeItem(userId, productId) {
    const cart = await this.getAll();
    const filtered = cart.filter(item => !(item.userId === userId && item.productId === productId));
    await fs.writeFile(path.join(DATA_DIR, 'cart.json'), JSON.stringify(filtered, null, 2));
    return filtered.filter(item => item.userId === userId);
  }

  static async clearCart(userId) {
    const cart = await this.getAll();
    const filtered = cart.filter(item => item.userId !== userId);
    await fs.writeFile(path.join(DATA_DIR, 'cart.json'), JSON.stringify(filtered, null, 2));
    return [];
  }
}

module.exports = Cart;