import fs from 'fs';
import path from 'path';

export default function afterBuildPlugin(outDir, target) {
  return {
    name: 'after-build',
    apply: 'build',

    async closeBundle() {
      if (target === 'www') {
        fs.copyFileSync(
          path.resolve(process.cwd(), 'www-home.html'),
          path.resolve(process.cwd(), 'www/home.html'),
        );
        fs.copyFileSync(
          path.resolve(process.cwd(), 'public/sw.js'),
          path.resolve(process.cwd(), 'www/sw.js'),
        );
        fs.renameSync(
          path.resolve(process.cwd(), `${outDir}/www.html`),
          path.resolve(process.cwd(), `${outDir}/index.html`),
        );
      }
    },
  };
}
