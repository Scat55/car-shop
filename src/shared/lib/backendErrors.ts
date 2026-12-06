const REASON_TO_CODE: Record<string, string> = {
  'Неправильный отп код': 'INCORRECT_OTP_CODE',
};

const normalize = (s: string) => s.trim().replace(/\.$/, '');

export function reasonToCode(reason: unknown): string | null {
  if (typeof reason !== 'string') return null;
  return REASON_TO_CODE[normalize(reason)] ?? null;
}
