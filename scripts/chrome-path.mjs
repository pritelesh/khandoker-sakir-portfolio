import fs from 'node:fs';

/**
 * Resolves a locally installed Chrome or Edge for PDF / social image generation.
 * Override with the CHROME_PATH environment variable when needed.
 */
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
].filter(Boolean);

const executablePath = candidates.find((candidate) => fs.existsSync(candidate));

if (!executablePath) {
  throw new Error(
    'Could not find Chrome or Edge. Set the CHROME_PATH environment variable to your browser executable.',
  );
}

export default executablePath;
