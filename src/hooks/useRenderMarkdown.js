import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { getMarkdown } from '~/utils/library';
import { markedParse } from '~/utils/marked';
import { useViewPortIn } from './useViewPortIn';
import Glightbox from 'glightbox';

export function useRenderMarkdown(selector) {
  let elements = null;
  const route = useRoute();
  const { viewPortIn } = useViewPortIn();
  const isLoading = ref(false);
  const pathString = ref('');
  const directory = ref('');
  const title = ref('');

  onMounted(() => {
    isLoading.value = false;
    // #ifdef WWW
    pathString.value = decodeURIComponent(location.hash).replace('#/', '');
    if (pathString.value === '') {
      location.href = 'https://hymnal.timeic.top/home.html';
      return;
    }
    // #else
    pathString.value = route.query.path;
    // #endif
    const pathArray = pathString.value.split('/');
    title.value = pathArray[pathArray.length - 1];
    getMarkdown(pathString.value).then(content => {
      // #ifdef WWW
      document.title = `${title.value} - ${pathArray[0]}`;
      // #endif
      directory.value = pathString.value.replace(title.value, '');
      const html = markedParse({
        title: title.value,
        content,
      });
      for (const el of html.querySelectorAll('a[data-glightbox=gallery')) {
        const src = el.getAttribute('href');
        el.setAttribute(
          'href',
          `https://mfbt5siz.cn-nb1.rainapp.top/d/hymnal-library/${pathString.value}/${src}`,
        );
      }
      elements = html;
      isLoading.value = true;
      const observer = viewPortIn(
        html.querySelectorAll('img, video'),
        entry => {
          const el = entry.target;
          const src = el.getAttribute('data-src');
          if (!/(http:\/\/|https:\/\/|:\/\/)/.test(src)) {
            const url = `https://mfbt5siz.cn-nb1.rainapp.top/d/hymnal-library/${pathString.value}/${src}`;
            el.setAttribute('src', url);
            if (el.nodeName === 'IMG') {
              const removeSkeleton = () => {
                el.removeEventListener('load', removeSkeleton);
                el.parentNode.classList.remove('skeleton');
              };
              el.addEventListener('load', removeSkeleton);
              el.classList.remove('hidden');
            }
          }
          observer.unobserve(entry.target);
        },
      );
      for (const el of html.querySelectorAll('audio')) {
        const src = el.getAttribute('data-src');
        const lazyMedia = () => {
          el.removeEventListener('play', lazyMedia);
          el.setAttribute('src', '');
          el.setAttribute('src', '/resources/silent.mp3');
          el.setAttribute(
            'src',
            `https://mfbt5siz.cn-nb1.rainapp.top/d/hymnal-library/${pathString.value}/${src}`,
          );
          el.play();
        };
        if (!/(http:\/\/|https:\/\/|:\/\/)/.test(src)) {
          el.addEventListener('play', lazyMedia);
        }
      }
      document.querySelector(selector).appendChild(html);
      const openHandler = event => {
        if (event.target.classList.contains('ginner-container')) {
          window.lightbox.close();
        }
      };
      window.lightbox = Glightbox({
        selector: '[data-glightbox="gallery"]',
        openEffect: 'fade',
        slideEffect: 'fade',
      });
      window.lightbox.on('open', () => {
        window.glightboxBody = document.querySelector('#glightbox-body');
        window.glightboxBody.addEventListener('click', openHandler);
      });
      window.lightbox.on('close', () => {
        window.glightboxBody.removeEventListener('click', openHandler);
        window.glightboxBody = null;
      });
    });
  });

  onBeforeUnmount(() => {
    if (isLoading.value) {
      for (const el of elements.querySelectorAll('video, audio')) {
        el.pause();
        el.src = '';
        el.load();
        el.remove();
      }
      elements.remove();
      elements = null;
      window.lightbox.destroy();
      directory.value = '';
      title.value = '';
    }
  });

  return {
    elements,
    isLoading,
    pathString,
    directory,
    title,
  };
}
