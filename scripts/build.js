// Simple build step: checks required files and writes dist/build-info.json
const fs = require('fs');
const path = require('path');

const required = ['src/app.js', 'src/server.js', 'src/expenses.js', 'public/index.html'];
for (const file of required) {
  if (!fs.existsSync(path.join(__dirname, '..', file))) {
    console.error(`Build failed: missing ${file}`);
    process.exit(1);
  }
}
const dist = path.join(__dirname, '..', 'dist');
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(
  path.join(dist, 'build-info.json'),
  JSON.stringify({ builtAt: new Date().toISOString(), files: required }, null, 2)
);
console.log('Build OK');
