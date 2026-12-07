import { createHash } from "node:crypto";

export const sha256 = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

export const STORAGE_KEY = "eternos-user";

export function storedState() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)!);
}
