# Data Model: NotebookLM-like 智能文档软件原型

**Date**: 2026-03-15
**Phase**: 1 - Design & Contracts

## Core Entities

### Source (文档来源)

**Purpose**: Represents a document added by the user as knowledge source

**Fields**:
- `id`: string (UUID)
- `type`: 'pdf' | 'web' | 'text' | 'video' | 'audio'
- `name`: string
- `addedAt`: ISO 8601 timestamp
- `metadata`: object (optional, type-specific data)

**Validation Rules**:
- `id` must be unique
- `type` must be one of the allowed values
- `name` must be non-empty string (max 200 chars)
- `addedAt` must be valid ISO 8601 format

**State Transitions**: None (immutable after creation)

**Example**:
```typescript
{
  id: "550e8400-e29b-41d4-a716-446655440000",
  type: "pdf",
  name: "Research Paper.pdf",
  addedAt: "2026-03-15T10:30:00Z",
  metadata: { size: 1024000 }
}
```

---

### Message (对话消息)

**Purpose**: Represents a message in the chat conversation

**Fields**:
- `id`: string (UUID)
- `role`: 'user' | 'assistant'
- `content`: string
- `timestamp`: ISO 8601 timestamp
- `sourceIds`: string[] (references to Source.id)

**Validation Rules**:
- `id` must be unique
- `role` must be 'user' or 'assistant'
- `content` must be non-empty string (max 10000 chars)
- `timestamp` must be valid ISO 8601 format
- `sourceIds` array can be empty but must be valid Source IDs if present

**Relationships**:
- Many-to-many with Source (a message can reference multiple sources)

**Example**:
```typescript
{
  id: "660e8400-e29b-41d4-a716-446655440001",
  role: "user",
  content: "What are the main findings?",
  timestamp: "2026-03-15T10:35:00Z",
  sourceIds: ["550e8400-e29b-41d4-a716-446655440000"]
}
```

---

### StudioOutput (Studio 输出)

**Purpose**: Represents generated content from Studio tools

**Fields**:
- `id`: string (UUID)
- `toolType`: 'audio-overview' | 'presentation' | 'flowchart' | 'timeline' | 'briefing' | 'infographic' | 'data-table'
- `title`: string
- `createdAt`: ISO 8601 timestamp
- `content`: object (tool-specific structure)
- `sourceIds`: string[] (references to Source.id)

**Validation Rules**:
- `id` must be unique
- `toolType` must be one of the allowed values
- `title` must be non-empty string (max 200 chars)
- `createdAt` must be valid ISO 8601 format
- `sourceIds` must contain at least one valid Source ID

**Relationships**:
- Many-to-many with Source (output generated from multiple sources)

**Example**:
```typescript
{
  id: "770e8400-e29b-41d4-a716-446655440002",
  toolType: "timeline",
  title: "Project Timeline",
  createdAt: "2026-03-15T10:40:00Z",
  content: { events: [...] },
  sourceIds: ["550e8400-e29b-41d4-a716-446655440000"]
}
```

## Application State (XState)

### AppState

**Purpose**: Top-level application state machine

**States**:
```typescript
type AppState =
  | { value: 'idle.empty'; context: EmptyContext }
  | { value: 'idle.ready'; context: ReadyContext }
  | { value: 'chatting'; context: ChattingContext }
  | { value: 'studio'; context: StudioContext }
```

**Context**:
```typescript
interface AppContext {
  sources: Source[]
  messages: Message[]
  studioOutputs: StudioOutput[]
  currentInput: string
  error: string | null
}
```

**Events**:
- `ADD_SOURCE`: { source: Source }
- `REMOVE_SOURCE`: { sourceId: string }
- `SEND_MESSAGE`: { content: string }
- `RECEIVE_RESPONSE`: { message: Message }
- `OPEN_STUDIO_TOOL`: { toolType: string }
- `CLOSE_STUDIO_TOOL`: void
- `GENERATE_OUTPUT`: { output: StudioOutput }

## localStorage Schema

### Storage Keys

**Key**: `notebooklm:sources`
**Value**: JSON array of Source objects
**Max Size**: ~5MB (browser limit consideration)

**Key**: `notebooklm:messages`
**Value**: JSON array of Message objects
**Max Size**: ~5MB

**Key**: `notebooklm:studio-outputs`
**Value**: JSON array of StudioOutput objects
**Max Size**: ~5MB

### Storage Operations

**Create**:
```typescript
const addSource = (source: Source) => {
  const sources = JSON.parse(localStorage.getItem('notebooklm:sources') || '[]')
  sources.push(source)
  localStorage.setItem('notebooklm:sources', JSON.stringify(sources))
}
```

**Read**:
```typescript
const getSources = (): Source[] => {
  return JSON.parse(localStorage.getItem('notebooklm:sources') || '[]')
}
```

**Update**:
```typescript
const updateSource = (id: string, updates: Partial<Source>) => {
  const sources = getSources()
  const index = sources.findIndex(s => s.id === id)
  if (index !== -1) {
    sources[index] = { ...sources[index], ...updates }
    localStorage.setItem('notebooklm:sources', JSON.stringify(sources))
  }
}
```

**Delete**:
```typescript
const deleteSource = (id: string) => {
  const sources = getSources().filter(s => s.id !== id)
  localStorage.setItem('notebooklm:sources', JSON.stringify(sources))
}
```

## Mock Data Patterns

### Response Generation

**Pattern matching**:
- Greeting patterns → friendly welcome responses
- Question patterns → contextual answers referencing sources
- Empty/unclear → clarification requests
- Error patterns → helpful error messages

**Timing**:
- Simulate 500ms-1500ms delay for realism
- Use `setTimeout` with random jitter

**Example**:
```typescript
const generateMockResponse = (userMessage: string, sources: Source[]): string => {
  if (/hello|hi|hey/i.test(userMessage)) {
    return "Hello! I'm ready to help you explore your documents."
  }
  if (sources.length === 0) {
    return "Please add some sources first so I can help you."
  }
  // Pattern matching logic...
  return `Based on ${sources.length} source(s), here's what I found...`
}
```
