const { argv } = require('process');

async function runCLI() {
  const args = argv.slice(2);
  if (args.length === 0) {
    console.log('Usage: node app.js cli <command> [options]');
    return;
  }

  const [mode, command, ...options] = args;
  if (mode !== 'cli') {
    console.log('Invalid mode. Use "cli" for CLI mode.');
    return;
  }

  if (command === 'product') {
    const productCommand = require('./commands/product');
    await productCommand(options);
  } else if (command === 'category') {
    const categoryCommand = require('./commands/category');
    await categoryCommand(options);
  } else if (command === 'user') {
    const userCommand = require('./commands/user');
    await userCommand(options);
  } else if (command === 'order') {
    const orderCommand = require('./commands/order');
    await orderCommand(options);
  } else {
    console.log('Unknown command');
  }
}

module.exports = runCLI;