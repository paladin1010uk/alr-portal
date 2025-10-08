// next.config.mjs (ESM)
import { createRequire } from 'module';
const req = createRequire(import.meta.url);

const PKG = 'relove-shared'; // use the actual package name if different
let mondayAbs = '';
try {
  mondayAbs = req.resolve(`${PKG}/src/utils/mondayTools.js`);
  console.log('[resolve:monday]', mondayAbs);
} catch (e) {
  console.log('[resolve:monday FAILED]', e.message);
}

export default {
  // Let Node load your shared package at runtime (avoids bundler fights)
  serverExternalPackages: [PKG],
  env: { RLV_MONDAY_PATH: mondayAbs },
};
