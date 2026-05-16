const Order = require('../../models/Order');
const parseArgs = require('../utils/parseArgs');

async function orderCommand(args) {
  const parsed = parseArgs(args);
  const subcommand = parsed._ && parsed._[0];

  try {
    if (subcommand === 'create') {
      const { userId, products } = parsed;
      if (!userId || !products) {
        console.log('Missing --userId or --products');
        return;
      }
      const order = await Order.create({ userId: parseInt(userId), products });
      console.log('Order created:', order);
    } else if (subcommand === 'list') {
      const { userId } = parsed;
      if (!userId) {
        console.log('Missing --userId');
        return;
      }
      const orders = await Order.getByUserId(parseInt(userId));
      console.table(orders);
    } else {
      console.log('Invalid subcommand. Use: create, list');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

module.exports = orderCommand;