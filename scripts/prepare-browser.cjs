const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { Arch } = require('builder-util');

module.exports = async (context) => {
    if (context.electronPlatformName !== process.platform || Arch[context.arch] !== process.arch) {
        throw new Error('Build on the target operating system and architecture so Puppeteer includes a compatible browser. Use the GitHub Actions build matrix.');
    }
    const puppeteerPackage = require('puppeteer/package.json');
    const cli = path.resolve(path.dirname(require.resolve('puppeteer/package.json')), puppeteerPackage.bin);
    const result = spawnSync(process.execPath, [cli, 'browsers', 'install', 'chrome'], {
        cwd: context.appDir,
        stdio: 'inherit'
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error('Could not download the Puppeteer browser for packaging.');
};
