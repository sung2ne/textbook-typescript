
interface CacheEntry<T> {
  value: T;
  expiredAt: number;
}

class Cache<K extends string | number, V> {
  private store = new Map<K, CacheEntry<V>>();

  set(key: K, value: V, ttlMs: number): void {
    this.store.set(key, {
      value,
      expiredAt: Date.now() + ttlMs,
    });
  }

  get(key: K): V | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;

    if (Date.now() > entry.expiredAt) {
      this.store.delete(key);
      return undefined;
    }

    return entry.value;
  }

  getOrSet(key: K, factory: () => V, ttlMs: number): V {
    const existing = this.get(key);
    if (existing !== undefined) return existing;

    const value = factory();
    this.set(key, value, ttlMs);
    return value;
  }

  clear(): void {
    this.store.clear();
  }
}

// 사용
const cache = new Cache<string, { id: number; name: string }>();

cache.set("user:1", { id: 1, name: "Alice" }, 60_000);
const user = cache.get("user:1"); // { id: number; name: string } | undefined
