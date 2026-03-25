export function isValidEmail(email) {
  // Simple and practical email regex for client-side validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
}

export function isValidName(name, minLen = 3) {
  return String(name).trim().length >= minLen;
}

export function isValidMarks(n) {
  const num = Number(n);
  return Number.isFinite(num) && num >= 0 && num <= 100;
}