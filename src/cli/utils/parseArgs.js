function parseArgs(args) {
  const parsed = {};
  let i = 0;
  while (i < args.length) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      let value = true;
      i++;
      if (i < args.length && !args[i].startsWith('--')) {
        // Collect all parts until next -- or end
        const valueParts = [];
        while (i < args.length && !args[i].startsWith('--')) {
          valueParts.push(args[i]);
          i++;
        }
        value = valueParts.join(' ');
      }
      parsed[key] = value;
    } else {
      parsed._ = parsed._ || [];
      parsed._.push(arg);
      i++;
    }
  }
  return parsed;
}

module.exports = parseArgs;