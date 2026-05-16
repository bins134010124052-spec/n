const User = require('../../models/User');
const parseArgs = require('../utils/parseArgs');

async function userCommand(args) {
  const parsed = parseArgs(args);
  const subcommand = parsed._ && parsed._[0];

  try {
    if (subcommand === 'register') {
      const { name, email, password } = parsed;
      if (!name || !email || !password) {
        console.log('Missing required fields: --name, --email, --password');
        return;
      }
      const user = await User.create({ name, email, password });
      console.log('User registered:', { id: user.id, name: user.name, email: user.email });
    } else if (subcommand === 'login') {
      const { email, password } = parsed;
      if (!email || !password) {
        console.log('Missing --email or --password');
        return;
      }
      const user = await User.authenticate(email, password);
      if (!user) {
        console.log('Invalid credentials');
        return;
      }
      const token = await User.generateToken(user);
      console.log('Login successful. Token:', token);
    } else {
      console.log('Invalid subcommand. Use: register, login');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

module.exports = userCommand;