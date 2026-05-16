const fs = require('fs').promises;
const path = require('path');
const { DATA_DIR } = require('../config');

class Product {
  static async getAll() {
    const data = await fs.readFile(path.join(DATA_DIR, 'products.json'), 'utf8');
    return JSON.parse(data);
  }

  static async getById(id) {
    const products = await this.getAll();
    return products.find(p => p.id === id);
  }

  static async create(productData) {
    const products = await this.getAll();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = { id: newId, ...productData };
    products.push(newProduct);
    await fs.writeFile(path.join(DATA_DIR, 'products.json'), JSON.stringify(products, null, 2));
    return newProduct;
  }

  static async update(id, updateData) {
    const products = await this.getAll();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...updateData };
    await fs.writeFile(path.join(DATA_DIR, 'products.json'), JSON.stringify(products, null, 2));
    return products[index];
  }

  static async delete(id) {
    const products = await this.getAll();
    const filtered = products.filter(p => p.id !== id);
    if (filtered.length === products.length) return false;
    await fs.writeFile(path.join(DATA_DIR, 'products.json'), JSON.stringify(filtered, null, 2));
    return true;
  }

  static async search(query) {
    const products = await this.getAll();
    return products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
  }
}

module.exports = Product;