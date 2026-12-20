const names = new Intl.DisplayNames(["en"], { type: "region" });

/** "IN" → "India". Leaves anything else as it is. */
export function countryName(code: string): string {
  if (!/^[A-Z]{2}$/.test(code)) return code;
  try {
    return names.of(code) ?? code;
  } catch {
    return code;
  }
}
