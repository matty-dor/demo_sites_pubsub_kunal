import type { StoredMockEvent } from '../store/mockEventsSlice'
import type { SchemaNode } from '../types/schema'
import { withEventTypeFirst } from './eventTypePayload'

/** Stable id so the seeded event survives redux-persist across reloads. */
export const PASSWORD_RESET_SEED_EVENT_ID = 'seed-password-reset-event'

export function passwordResetSeedSchema(): SchemaNode[] {
  return [
    { id: 'seed-pwreset-customer-id', key: 'customer_id', type: 'string' },
    { id: 'seed-pwreset-date', key: 'date', type: 'date' },
    { id: 'seed-pwreset-url', key: 'password_change_url', type: 'string' },
    { id: 'seed-pwreset-email', key: 'email_address', type: 'string' },
  ]
}

/** Today's date in `YYYY-MM-DD` for the seeded payload's `date` field. */
export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10)
}

export function passwordResetSeedPayload(): Record<string, unknown> {
  return withEventTypeFirst('password_reset', {
    customer_id: '12345',
    date: todayIsoDate(),
    password_change_url: 'https://www.nhl.com/oilers/',
    email_address: 'wentworthmm@gmail.com',
  })
}

export function passwordResetSeedEvent(): StoredMockEvent {
  return {
    id: PASSWORD_RESET_SEED_EVENT_ID,
    name: 'password_reset',
    schema: passwordResetSeedSchema(),
    createdAt: '2026-06-25T00:00:00.000Z',
  }
}

export function isPasswordResetSeedEvent(event: { id: string; name: string }): boolean {
  return event.id === PASSWORD_RESET_SEED_EVENT_ID || event.name === 'password_reset'
}
