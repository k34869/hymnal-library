/**
 * 不重复随机数生成
 * @param {number} min 最小数
 * @param {number} max 最大数
 * @param {number} count 个数
 * @returns {Array} 生成结果
 */
export function uniqueRandoms(min, max, count) {
  if (min > max) throw new Error('min 必须 <= max');
  const rangeSize = max - min + 1;
  if (count > rangeSize)
    throw new Error(
      `无法生成 ${count} 个不重复随机数，因为范围大小只有 ${rangeSize}`,
    );

  const arr = Array.from({ length: rangeSize }, (_, i) => min + i);

  for (let i = rangeSize - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr.slice(0, count);
}

/**
 * 版本号对比
 * @param {string} v1 版本1
 * @param {string} v2 版本2
 * @returns {number} (1: v1 > v2), (0: v1 = v2), (-1: v1 < v2)
 */
export function compareVersion(v1, v2) {
  const a1 = v1.split('.').map(Number);
  const a2 = v2.split('.').map(Number);

  const len = Math.max(a1.length, a2.length);

  for (let i = 0; i < len; i++) {
    const n1 = a1[i] ?? 0;
    const n2 = a2[i] ?? 0;

    if (n1 > n2) return 1;
    if (n1 < n2) return -1;
  }

  return 0;
}
