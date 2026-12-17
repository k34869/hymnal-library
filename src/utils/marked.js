import { marked } from 'marked';
import { $ } from '~/utils/dom';

/**
 * markdown 解析
 * @param {object} options { title, content }
 * @returns {Element} 解析后的 HTML 元素
 */
export function markedParse(options = {}) {
  const { title, content } = options;
  const html = marked.parse(content);
  const elements = $(`<h2 class="title">${title}</h2>${html}`);
  for (const el of elements.querySelectorAll('audio, video')) {
    el.setAttribute('data-src', el.getAttribute('src'));
    el.setAttribute('controlsList', 'nodownload');
    // #ifdef WWW
    el.src =
      el.nodeName === 'AUDIO'
        ? 'https://cdn.jsdmirror.com/gh/k34869/hymnal-library@main/public/resources/silent.mp3'
        : '';
    // #else
    el.src = el.nodeName === 'AUDIO' ? '/resources/silent.mp3' : '';
    // #endif
  }
  return elements;
}
