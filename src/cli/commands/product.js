const Product = require('../../models/Product');
const parseArgs = require('../utils/parseArgs');

async function productCommand(args) {
  const parsed = parseArgs(args);
  const subcommand = parsed._ && parsed._[0];

  try {
    if (subcommand === 'list') {
      const products = await Product.getAll();
      console.table(products);
    } else if (subcommand === 'add') {
      const { name, price, stock, category } = parsed;
      if (!name || !price || !stock || !category) {
        console.log('Missing required fields: --name, --price, --stock, --category');
        return;
      }
      const product = await Product.create({
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        category
      });
      console.log('Product added:', product);
    } else if (subcommand === 'update') {
      const { id, ...updateData } = parsed;
      if (!id) {
        console.log('Missing --id');
        return;
      }
      const product = await Product.update(parseInt(id), updateData);
      if (!product) {
        console.log('Product not found');
        return;
      }
      console.log('Product updated:', product);
    } else if (subcommand === 'delete') {
      const { id } = parsed;
      if (!id) {
        console.log('Missing --id');
        return;
      }
      const deleted = await Product.delete(parseInt(id));
      if (!deleted) {
        console.log('Product not found');
        return;
      }
      console.log('Product deleted');
    } else {
      console.log('Invalid subcommand. Use: list, add, update, delete');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

module.exports = productCommand;