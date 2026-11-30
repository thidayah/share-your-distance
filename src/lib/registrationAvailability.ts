import type { TypesCategory } from '@/types/database';

const EVENT_STARTS_AT = Date.parse('2026-12-19T06:00:00+07:00');
const REGISTRATION_CLOSES_AT = EVENT_STARTS_AT - 3 * 24 * 60 * 60 * 1000;

export type RegistrationUnavailableReason = 'sold_out' | 'registration_closed';

export function isRegistrationClosed(now = Date.now()): boolean {
  return now >= REGISTRATION_CLOSES_AT;
}

export function isCategorySoldOut(
  category: Pick<TypesCategory, 'max_participants' | 'current_participants'>,
): boolean {
  return category.max_participants !== null
    && category.max_participants > 0
    && (category.current_participants ?? 0) >= category.max_participants;
}
