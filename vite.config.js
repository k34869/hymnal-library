import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import WindiCSS from 'vite-plugin-windicss';
import afterBuild from './plugins/afterBuild';
import {
  conditionalCompile,
  htmlConditionalCompile,
} from './plugins/conditionalCompile';

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  let outDir;
  if (env.VITE_TARGET === 'www') {
    outDir = 'www';
  } else if (env.VITE_TARGET === 'desktop') {
    outDir = 'desktop/resources';
  } else {
    outDir = 'dist';
  }

  return {
    // 构建后的资源路径使用相对路径
    base:
      env.VITE_TARGET === 'www' && command === 'build'
        ? 'https://cdn.jsdmirror.com/gh/k34869/hymnal-library@main/www/'
        : './',
    build: {
      outDir,
      rollupOptions: {
        input:
          env.VITE_TARGET === 'www'
            ? path.resolve(process.cwd(), 'www.html')
            : path.resolve(process.cwd(), 'index.html'),
        output: {
          // 合并 Chunks
          manualChunks() {
            return 'index';
          },
        },
      },
      copyPublicDir: env.VITE_TARGET === 'www' ? false : true,
    },
    plugins: [
      vue({
        template: {
          compilerOptions: {
            // 所有以 mdui- 开头的标签名都是 mdui 组件
            isCustomElement: tag => tag.startsWith('mdui-'),
          },
        },
      }),
      WindiCSS(),
      afterBuild(outDir, env.VITE_TARGET),
      conditionalCompile({
        WWW: env.VITE_TARGET === 'www',
        MOBILE: env.VITE_TARGET === 'mobile' || env.VITE_TARGET === undefined,
        DESKTOP: env.VITE_TARGET === 'desktop',
      }),
      htmlConditionalCompile({
        WWW: env.VITE_TARGET === 'www',
        MOBILE: env.VITE_TARGET === 'mobile' || env.VITE_TARGET === undefined,
        DESKTOP: env.VITE_TARGET === 'desktop',
      }),
    ],
    resolve: {
      alias: {
        '~': path.resolve(__dirname, 'src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
    },
  };
});
