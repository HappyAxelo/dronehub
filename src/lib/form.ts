/** Server-safe helpers for parsing admin form values. */

/** Split a comma/newline separated string into a trimmed string[]. */
export function parseList(value: FormDataEntryValue | null): string[] {
  if (!value) return [];
  return String(value)
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Parse "key: value" lines into a record (for drone specs, etc.). */
export function parseKeyValues(
  value: FormDataEntryValue | null
): Record<string, string> {
  if (!value) return {};
  const out: Record<string, string> = {};
  for (const line of String(value).split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const k = line.slice(0, idx).trim();
    const v = line.slice(idx + 1).trim();
    if (k) out[k] = v;
  }
  return out;
}

/** Empty-string → null (so optional URL/text columns store null, not ""). */
export function orNull(value: FormDataEntryValue | null): string | null {
  const s = value ? String(value).trim() : "";
  return s === "" ? null : s;
}

/** Parse an integer or return null. */
export function intOrNull(value: FormDataEntryValue | null): number | null {
  const n = Number(value);
  return Number.isFinite(n) && String(value ?? "").trim() !== "" ? Math.trunc(n) : null;
}
