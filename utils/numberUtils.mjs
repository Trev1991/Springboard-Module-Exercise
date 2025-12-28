export function add(a, b) {
  return Number(a) + Number(b);
}

export function isEven(n) {
  return Number(n) % 2 === 0;
}

export function clamp(n, min, max) {
  const num = Number(n);
  return Math.min(Math.max(num, Number(min)), Number(max));
}
