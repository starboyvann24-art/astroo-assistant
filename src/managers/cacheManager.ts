type Entry<T> = { value: T; expiresAt: number };

export class CacheManager<T> {
  private readonly store = new Map<string, Entry<T>>();

  constructor(
    private readonly ttlMs: number,
    private readonly maxSize = 500,
  ) {}

  set(key: string, value: T): void {
    if (this.store.size >= this.maxSize) {
      const [oldestKey] = this.store.keys();
      if (oldestKey) this.store.delete(oldestKey);
    }

    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  getOrSet(key: string, factory: () => T): T {
    const cached = this.get(key);
    if (cached !== undefined) return cached;

    const value = factory();
    this.set(key, value);
    return value;
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  deleteMany(keys: string[]): void {
    for (const key of keys) this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }

  prune(): number {
    const now = Date.now();
    let removed = 0;

    for (const [key, entry] of this.store.entries()) {
      if (now > entry.expiresAt) {
        this.store.delete(key);
        removed += 1;
      }
    }

    return removed;
  }

  size(): number {
    return this.store.size;
  }
}