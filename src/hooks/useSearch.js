import { onMounted, nextTick } from 'vue';
import { Document } from 'flexsearch';
import { data } from '../assets/json/db.json';
import { loadIndex, saveIndex } from '~/utils/db';

// 创建 FlexSearch 索引
function createIndex() {
  return new Document({
    document: {
      id: 'id',
      index: ['name', 'description'],
      store: ['name', 'description', 'category', 'path', 'type'],
    },
    tokenize: 'full',
    encode: str =>
      str
        .trim()
        .toLowerCase()
        .split(/[\p{Z}\p{S}\p{P}\p{C}]+/u),
    resolution: 9,
  });
}

// 初始化搜索
async function initSearch() {
  const index = createIndex();

  try {
    const cached = await loadIndex(index);

    if (cached) {
      console.log('FlexSearch：已恢复 IndexedDB 缓存');
      return index;
    }
  } catch (error) {
    console.warn('索引缓存恢复失败，重新构建', error);
  }

  // 重新构建索引
  for (const item of data) {
    index.add(item);
  }

  // 保存索引
  try {
    await saveIndex(index);

    console.log('FlexSearch：索引构建完成并已缓存');
  } catch (error) {
    console.warn('索引缓存保存失败', error);
  }

  return index;
}

let index = null;

export function useSearch() {
  onMounted(async () => {
    if (index === null) {
      await nextTick();

      requestAnimationFrame(() => {
        setTimeout(async () => {
          index = await initSearch();
        }, 0);
      });
    }
  });

  function search(query, field = ['name', 'description'], isHighlight = true) {
    const maps = {};
    const results = index.search(query, {
      limit: 24,
      enrich: true,
    });

    const reg = new RegExp(`(${query})`, 'gi');
    for (const item of results) {
      if (field.includes(item.field)) {
        for (const e of item.result) {
          if (!maps[e.id]) {
            maps[e.id] = Object.assign({}, e.doc);
          }
          maps[e.id].id = e.id;
          maps[e.id].name = isHighlight
            ? e.doc.name.replace(reg, `<span class="mark">$1</span>`)
            : e.doc.name;
          maps[e.id].description = isHighlight
            ? e.doc.description.replace(reg, `<span class="mark">$1</span>`)
            : e.doc.description;
        }
      }
    }
    return Object.values(maps);
  }

  return {
    search,
    data,
  };
}
