import type { TypesCategory } from '@/types/database';

export type RegistrationUnavailableReason = 'sold_out' | 'registration_closed';

export function isRegistrationClosed(
  registrationClosesAt: string | null,
  now = Date.now(),
): boolean {
  if (!registrationClosesAt) return false;

  const closingTime = Date.parse(registrationClosesAt);
  if (!Number.isFinite(closingTime)) {
    throw new Error('Invalid registration closing timestamp');
  }

  return now >= closingTime;
}

export function isCategorySoldOut(
  category: Pick<TypesCategory, 'max_participants' | 'current_participants'>,
): boolean {
  return category.max_participants !== null
    && category.max_participants > 0
    && (category.current_participants ?? 0) >= category.max_participants;
}
