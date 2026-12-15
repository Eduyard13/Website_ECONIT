export const normalize = (s) =>
  s
    .toLowerCase()
    .replaceAll("ё", "е")
    .trim()
    .replace(/(\d)\s+(?=\d)/g, "$1");
export function find(entries, q, prefix = "") {
  const words = normalize(q).split(/\s+/);
  return entries.filter(
    ([code, ...names]) =>
      code.startsWith(normalize(prefix)) &&
      words.every((word) =>
        normalize([code, ...names].join(" ")).includes(word),
      ),
  );
}
export function draft(form) {
  return Array.from(
    new FormData(form),
    ([key, value]) => key + ": " + value,
  ).join("\n");
}
