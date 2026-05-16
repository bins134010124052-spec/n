const fs = require('fs').promises;
const path = require('path');
const { DATA_DIR } = require('../config');
const Product = require('./Product');

class Order {
  static async getAll() {
    const data = await fs.readFile(path.join(DATA_DIR, 'orders.json'), 'utf8');
    return JSON.parse(data);
  }

  static async getById(id) {
    const orders = await this.getAll();
    return orders.find(o => o.id === id);
  }

  static async getByUserId(userId) {
    const orders = await this.getAll();
    return orders.filter(o => o.userId === userId);
  }

  static async create(orderData) {
    const orders = await this.getAll();
    const newId = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;

    // Parse products "1:2,3:1" -> [{productId:1, quantity:2}, {productId:3, quantity:1}]
    const products = orderData.products.split(',').map(p => {
      const [productId, quantity] = p.split(':').map(Number);
      return { productId, quantity };
    });

    // Calculate total
    let total = 0;
    for (const item of products) {
      const product = await Product.getById(item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock < item.quantity) throw new Error(`Insufficient stock for ${product.name}`);
      total += product.price * item.quantity;
      // Update stock
      await Product.update(item.productId, { stock: product.stock - item.quantity });
    }

    const newOrder = {
      id: newId,
      userId: orderData.userId,
      products,
      total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    await fs.writeFile(path.join(DATA_DIR, 'orders.json'), JSON.stringify(orders, null, 2));
    return newOrder;
  }

  static async updateStatus(id, status) {
    const orders = await this.getAll();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return null;
    orders[index].status = status;
    await fs.writeFile(path.join(DATA_DIR, 'orders.json'), JSON.stringify(orders, null, 2));
    return orders[index];
  }
}

module.exports = Order;