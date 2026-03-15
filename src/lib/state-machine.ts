import { createMachine } from 'xstate'

export type AppState = 'empty' | 'ready' | 'chatting' | 'studio' | 'generating'

export type AppEvent =
  | { type: 'ADD_SOURCE' }
  | { type: 'SEND_MESSAGE' }
  | { type: 'RECEIVE_RESPONSE' }
  | { type: 'SWITCH_TO_STUDIO' }
  | { type: 'SWITCH_TO_CHAT' }
  | { type: 'START_GENERATION' }
  | { type: 'COMPLETE_GENERATION' }

export const appMachine = createMachine({
  id: 'app',
  initial: 'empty' as AppState,
  states: {
    empty: {
      on: {
        ADD_SOURCE: 'ready',
      },
    },
    ready: {
      on: {
        ADD_SOURCE: 'ready',
        SEND_MESSAGE: 'chatting',
        SWITCH_TO_STUDIO: 'studio',
      },
    },
    chatting: {
      on: {
        RECEIVE_RESPONSE: 'ready',
      },
    },
    studio: {
      on: {
        SWITCH_TO_CHAT: 'ready',
        START_GENERATION: 'generating',
      },
    },
    generating: {
      on: {
        COMPLETE_GENERATION: 'studio',
      },
    },
  },
})
