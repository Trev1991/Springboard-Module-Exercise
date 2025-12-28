export function capitalize(str) {
  if (typeof str !== `string` || str.length === 0) return str;
  return `${str[0].toUpperCase()}${str.slice(1)}`;
}

export function reverse(str) {
  if (typeof str !== `string`) return str;
  return [...str].reverse().join(``);
}

export function toKebabCase(str) {
  if (typeof str !== `string`) return str;
  return str
    .trim()
    .toLowerCase()
    .replace(/\s+/g, `-`)
    .replace(/[^a-z0-9-]/g, ``);
}
