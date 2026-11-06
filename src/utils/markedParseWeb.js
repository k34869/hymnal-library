import { marked } from 'marked';
import { $ } from '~/utils/dom';

// 自定义 marked 渲染
marked.use({
  renderer: {
    image({ href, text, title }) {
      return `<a data-fancybox="gallery" target-src="${href}" data-src="/resources/transparent.png" ${
        title ? 'title="' + title + '"' : ''
      }><img src="/resources/transparent.png" alt="${text}" class="image" /></a>`;
    },
  },
});

/**
 * markdown 解析
 * @param {object} options { title, content }
 * @returns {Element} 解析后的 HTML 元素
 */
export const markedParse = (options = {}) => {
  const { title, content } = options;
  const html = marked.parse(content);
  const elements = $(`<h2 class="title">${title}</h2>${html}`);
  for (const el of elements.querySelectorAll('audio, video')) {
    el.setAttribute('data-src', el.src);
    el.setAttribute('controlsList', 'nodownload');
    el.src =
      el.nodeName === 'AUDIO'
        ? 'https://cdn.jsdmirror.com/gh/k34869/hymnal-library@main/public/resources/silent.mp3'
        : '';
  }
  return elements;
};
