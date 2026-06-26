import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import {
  PASSWORD_RESET_SEED_EVENT_ID,
  passwordResetSeedPayload,
} from '../lib/seedDemoEvents'
import { buildDefaultPayload } from '../lib/schemaDefaults'
import type { SchemaNode } from '../types/schema'

export type EventPayloadsState = {
  byEventId: Record<string, Record<string, unknown>>
}

const initialState: EventPayloadsState = {
  byEventId: {},
}

export const eventPayloadsSlice = createSlice({
  name: 'eventPayloads',
  initialState,
  reducers: {
    setPayloadForEvent: (
      state,
      action: PayloadAction<{ eventId: string; payload: Record<string, unknown> }>,
    ) => {
      state.byEventId[action.payload.eventId] = action.payload.payload
    },
    ensureDefaultPayloadForEvent: (
      state,
      action: PayloadAction<{ eventId: string; schema: SchemaNode[]; eventName: string }>,
    ) => {
      const { eventId, schema, eventName } = action.payload
      if (!state.byEventId[eventId]) {
        state.byEventId[eventId] = buildDefaultPayload(schema, eventName)
      }
    },
    removePayloadForEvent: (state, action: PayloadAction<string>) => {
      delete state.byEventId[action.payload]
    },
    resetEventPayloads: () => initialState,
    refreshSeedDemoPayload: (state) => {
      state.byEventId[PASSWORD_RESET_SEED_EVENT_ID] = passwordResetSeedPayload()
    },
  },
})

export const {
  setPayloadForEvent,
  ensureDefaultPayloadForEvent,
  removePayloadForEvent,
  resetEventPayloads,
  refreshSeedDemoPayload,
} = eventPayloadsSlice.actions
