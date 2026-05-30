import fs from "fs";
import path from "path";

const STORE_DIR = path.join(process.cwd(), "store");

function ensureDir(): void {
  if (!fs.existsSync(STORE_DIR)) fs.mkdirSync(STORE_DIR, { recursive: true });
}

function filePath(collection: string): string {
  return path.join(STORE_DIR, `${collection}.json`);
}

function read<T>(collection: string): T[] {
  ensureDir();
  const fp = filePath(collection);
  if (!fs.existsSync(fp)) return [];
  try {
    const raw = fs.readFileSync(fp, "utf-8");
    return JSON.parse(raw) as T[];
  } catch { return []; }
}

function write<T>(collection: string, data: T[]): void {
  ensureDir();
  fs.writeFileSync(filePath(collection), JSON.stringify(data, null, 2), "utf-8");
}

export function getAll<T>(collection: string): T[] {
  return read<T>(collection);
}

export function getById<T extends { id: string }>(collection: string, id: string): T | null {
  return read<T>(collection).find((item) => item.id === id) || null;
}

export function create<T extends { id: string }>(collection: string, item: T): T {
  const items = read<T>(collection);
  items.push(item);
  write(collection, items);
  return item;
}

export function update<T extends { id: string }>(collection: string, id: string, updates: Partial<T>): T | null {
  const items = read<T>(collection);
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...updates };
  write(collection, items);
  return items[idx];
}

export function remove<T extends { id: string }>(collection: string, id: string): boolean {
  const items = read<T>(collection);
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  write(collection, filtered);
  return true;
}

export function seed<T extends { id: string }>(collection: string, data: T[]): void {
  const existing = read<T>(collection);
  if (existing.length === 0) {
    write(collection, data);
  }
}
