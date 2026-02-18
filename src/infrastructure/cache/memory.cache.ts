import { Cache } from "./cache.interface";

export class MemoryCache implements Cache {
  private store = new Map<string, any>();

  get<T>(key: string): T | null {
    return this.store.get(key) || null;
  }

  set<T>(key: string, value: T): void {
    this.store.set(key, value);
  }

  del(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }
}
