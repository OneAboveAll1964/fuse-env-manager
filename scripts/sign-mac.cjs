const { execFileSync } = require('node:child_process');

module.exports = async ({ app }) => {
  execFileSync('codesign', ['--force', '--deep', '--sign', '-', app], { stdio: 'inherit' });
};
