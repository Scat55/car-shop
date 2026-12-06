import type { TFunction } from 'i18next';
import { reasonToCode } from './backendErrors';

export function getErrorMessage(error: unknown, t: TFunction): string {
  const reason = (error as { data?: { reason?: unknown } } | undefined)?.data?.reason;
  const code = reasonToCode(reason);

  if (code) return t(`errors.${code}` as never);

  console.error('Unmapped backend error:', reason ?? error);
  return t('errors.unknown');
}
