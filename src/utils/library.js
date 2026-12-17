export async function getFsList(path) {
  return fetch(`/library/${path ? path + '/' : ''}map.json`).then(res =>
    res.json(),
  );
}

// #ifdef WWW
export async function getMarkdown(path) {
  return fetch(
    `https://cdn.jsdmirror.com/gh/k34869/hymnal-library@main/public/library/${path ? path + '/' : ''}index.md`,
  ).then(res => res.text());
}
// #else
export async function getMarkdown(path) {
  return fetch(`/library/${path ? path + '/' : ''}index.md`).then(res =>
    res.text(),
  );
}
// #endif

export function filterMark(string) {
  return string.replace(/<span class="mark">|<\/span>/g, '');
}

export function getPageItemLength(itemHeight) {
  return parseInt(
    document.getElementById('main').getBoundingClientRect().height /
      itemHeight +
      5,
  );
}

export function getPageNumber(listLength, pageItemLength) {
  const num = listLength / pageItemLength;
  return Number.isInteger(num) ? num : parseInt(num) + 1;
}
