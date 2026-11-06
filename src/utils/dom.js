/**
 * 通过字符串创建 Element
 * @param {string} string 元素字符串
 * @returns {Element} 元素
 */
export function $(string) {
  const container = document.createElement('div');
  container.innerHTML = string;
  return container;
}

/**
 * 异步获取 DOM 元素
 * @param {Element} [parentNode=document] 父节点
 * @param {string} [selector='body'] CSS 选择器
 * @param {number} [timeout=3000] 超时时间
 * @returns {Promise} resolve(el)
 */
export async function getDom(
  parentNode = document,
  selector = 'body',
  timeout = 3000,
) {
  return new Promise((resolve, reject) => {
    try {
      let timeBrack, timer;
      timer = setInterval(() => {
        const el = parentNode.querySelector(selector);
        if (el) {
          clearInterval(timer);
          clearTimeout(timeBrack);
          resolve(el);
        }
      }, 50);
      timeBrack = setTimeout(() => {
        clearInterval(timer);
        clearTimeout(timeBrack);
        reject(`'${selector}' DOM find not found`);
      }, timeout);
    } catch (err) {
      reject(err.message);
    }
  });
}
