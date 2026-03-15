import type { Source } from '@/types/source'
import type { Message } from '@/types/message'

const KEYS = {
  sources: 'notebooklm:sources',
  messages: 'notebooklm:messages',
  settings: 'notebooklm:settings',
} as const

export interface Settings {
  lastActiveView: 'chat' | 'studio'
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.error(`localStorage quota exceeded or unavailable for key "${key}"`, err)
  }
}

export const storage = {
  getSources(): Source[] {
    const raw = safeRead<Array<Source & { addedAt: string }>>(KEYS.sources, [])
    return raw.map((s) => ({ ...s, addedAt: new Date(s.addedAt) }))
  },
  setSources(sources: Source[]): void {
    safeWrite(KEYS.sources, sources)
  },

  getMessages(): Message[] {
    const raw = safeRead<Array<Message & { timestamp: string }>>(KEYS.messages, [])
    return raw.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }))
  },
  setMessages(messages: Message[]): void {
    safeWrite(KEYS.messages, messages)
  },

  getSettings(): Settings {
    return safeRead<Settings>(KEYS.settings, { lastActiveView: 'chat' })
  },
  setSettings(settings: Settings): void {
    safeWrite(KEYS.settings, settings)
  },
}
