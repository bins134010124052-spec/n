const Category = require('../../models/Category');
const parseArgs = require('../utils/parseArgs');

async function categoryCommand(args) {
  const parsed = parseArgs(args);
  const subcommand = parsed._ && parsed._[0];

  try {
    if (subcommand === 'list') {
      const categories = await Category.getAll();
      console.table(categories);
    } else if (subcommand === 'add') {
      const { name } = parsed;
      if (!name) {
        console.log('Missing --name');
        return;
      }
      const category = await Category.create({ name });
      console.log('Category added:', category);
    } else {
      console.log('Invalid subcommand. Use: list, add');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

module.exports = categoryCommand;