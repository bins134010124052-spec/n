const fs = require('fs').promises;
const path = require('path');
const { DATA_DIR } = require('../config');

class Category {
  static async getAll() {
    const data = await fs.readFile(path.join(DATA_DIR, 'categories.json'), 'utf8');
    return JSON.parse(data);
  }

  static async getById(id) {
    const categories = await this.getAll();
    return categories.find(c => c.id === id);
  }

  static async create(categoryData) {
    const categories = await this.getAll();
    const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
    const newCategory = { id: newId, ...categoryData };
    categories.push(newCategory);
    await fs.writeFile(path.join(DATA_DIR, 'categories.json'), JSON.stringify(categories, null, 2));
    return newCategory;
  }

  static async update(id, updateData) {
    const categories = await this.getAll();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return null;
    categories[index] = { ...categories[index], ...updateData };
    await fs.writeFile(path.join(DATA_DIR, 'categories.json'), JSON.stringify(categories, null, 2));
    return categories[index];
  }

  static async delete(id) {
    const categories = await this.getAll();
    const filtered = categories.filter(c => c.id !== id);
    if (filtered.length === categories.length) return false;
    await fs.writeFile(path.join(DATA_DIR, 'categories.json'), JSON.stringify(filtered, null, 2));
    return true;
  }
}

module.exports = Category;