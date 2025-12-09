import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import os from 'os';

const cwd = process.cwd();
const dest = path.join(cwd, 'client', 'public', 'profile.jpg');

const envSource = process.env.PROFILE_SRC;
const home = os.homedir();
const candidates = [];
if (envSource) candidates.push(envSource);
// Common Windows OneDrive Desktop
candidates.push(path.join(home, 'OneDrive', 'Desktop', 'profile.jpg'));
// Common Desktop
candidates.push(path.join(home, 'Desktop', 'profile.jpg'));
// Project root
candidates.push(path.join(cwd, 'profile.jpg'));

async function run() {
  for (const src of candidates) {
    try {
      if (!src) continue;
      if (fsSync.existsSync(src)) {
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.copyFile(src, dest);
        console.log(`Copied profile image from '${src}' to '${dest}'`);
        return;
      }
    } catch (err) {
      // continue to next
    }
  }

  console.log('No profile image found in default locations. Skipping copy.');
  console.log('You can set PROFILE_SRC to a path or run the PowerShell helper in ./script/copy-profile.ps1');
}

run().catch((err) => {
  console.error('Error copying profile image:', err);
  process.exit(1);
});
