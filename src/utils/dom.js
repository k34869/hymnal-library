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
