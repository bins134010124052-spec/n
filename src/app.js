const { argv } = require('process');

async function main() {
  const args = argv.slice(2);
  if (args.length === 0 || args[0] === 'server') {
    require('./server/server');
  } else if (args[0] === 'cli') {
    const runCLI = require('./cli');
    await runCLI();
  } else {
    console.log('Usage: node src/app.js [server|cli <command>]');
  }
}

main().catch(console.error);