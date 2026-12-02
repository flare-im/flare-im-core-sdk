type AccountMessagePage<Row> = {
  rows: Row[];
  nextCursor?: string;
};

const MAX_PAGE_SIZE = 256;

/** Seek by primary key inside one account's index range. */
export function readAccountMessagePage<Row extends { key: string }>(
  store: IDBObjectStore,
  userId: string,
  { afterKey, limit }: { afterKey?: string; limit: number },
): Promise<AccountMessagePage<Row>> {
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_PAGE_SIZE) {
    return Promise.reject(new Error("invalid message search page size"));
  }

  const request = store.index("userId").openCursor(IDBKeyRange.only(userId));
  return new Promise((resolve, reject) => {
    const rows: Row[] = [];
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) {
        resolve({ rows });
        return;
      }
      if (afterKey !== undefined) {
        const order = indexedDB.cmp(cursor.primaryKey, afterKey);
        if (order < 0) {
          cursor.continuePrimaryKey(userId, afterKey);
          return;
        }
        if (order === 0) {
          cursor.continue();
          return;
        }
      }
      if (rows.length === limit) {
        resolve({ rows, nextCursor: rows.at(-1)?.key });
        return;
      }
      rows.push(cursor.value as Row);
      cursor.continue();
    };
  });
}
