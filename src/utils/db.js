const DB_NAME = 'flexsearch-cache';
const STORE_NAME = 'indexes';
const CACHE_VERSION = '1';

// 打开 IndexedDB
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Promise 化 IndexedDB 请求
function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Promise 化事务
function transactionResult(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

// 批量写入 IndexedDB
export async function saveIndex(index) {
  // 收集 FlexSearch 导出的索引数据
  const entries = [];

  await index.export((key, value) => {
    entries.push([key, value]);
  });

  const db = await openDB();

  try {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    const done = transactionResult(tx);

    // 清空旧缓存
    store.clear();

    // 保存缓存版本
    store.put(CACHE_VERSION, '__version__');

    // 批量保存索引
    for (const [key, value] of entries) {
      store.put(value, key);
    }

    await done;
  } finally {
    db.close();
  }
}

// 读取全部缓存
async function getAll() {
  const db = await openDB();

  try {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);

    const [keys, values] = await Promise.all([
      requestResult(store.getAllKeys()),
      requestResult(store.getAll()),
    ]);

    return Object.fromEntries(keys.map((key, i) => [key, values[i]]));
  } finally {
    db.close();
  }
}

// 恢复 FlexSearch 索引
export async function loadIndex(index) {
  const cache = await getAll();

  // 检查缓存版本
  if (cache.__version__ !== CACHE_VERSION) {
    return false;
  }

  const keys = Object.keys(cache).filter(key => key !== '__version__');

  if (!keys.length) {
    return false;
  }

  for (const key of keys) {
    await index.import(key, cache[key]);
  }
  return true;
}
