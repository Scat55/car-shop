export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').replace(/^[78]/, '').slice(0, 10);

  const code = digits.slice(0, 3);
  const first = digits.slice(3, 6);
  const second = digits.slice(6, 8);
  const third = digits.slice(8, 10);

  if (digits.length === 0) return '';

  let result = '+7';
  if (code) result += ` (${code}`;
  if (code.length === 3) result += ')';
  if (first) result += ` ${first}`;
  if (second) result += `-${second}`;
  if (third) result += `-${third}`;

  return result;
}
