# UI Component Contracts

**Date**: 2026-03-15
**Project Type**: Web Application (Frontend)

## Component Interface Contracts

### SourcePanel Component

**Purpose**: Display and manage document sources in left panel

**Props**:
```typescript
interface SourcePanelProps {
  sources: Source[]
  onAddSource: (source: Source) => void
  onRemoveSource: (sourceId: string) => void
}
```

**Behavior**:
- Display empty state when `sources.length === 0`
- Show "+ 添加来源" button always visible
- Render source list with type icons and names
- Support remove action on each source item

**Accessibility**:
- Button has `aria-label="添加来源"`
- List has `role="list"` with proper `aria-label`
- Each item has delete button with `aria-label="删除 {sourceName}"`

---

### ChatPanel Component

**Purpose**: Display conversation and handle user input

**Props**:
```typescript
interface ChatPanelProps {
  messages: Message[]
  isLoading: boolean
  onSendMessage: (content: string) => void
  hasSource: boolean
}
```

**Behavior**:
- Show empty state with "添加来源即可开始使用" when `!hasSource`
- Display message history with auto-scroll to bottom
- Input field disabled when `isLoading`
- Submit on Enter key (Shift+Enter for new line)

**Accessibility**:
- Input has `aria-label="输入消息"`
- Loading state announced with `aria-live="polite"`
- Message list has `role="log"` for screen readers

---

### StudioPanel Component

**Purpose**: Display Studio tools and outputs

**Props**:
```typescript
interface StudioPanelProps {
  outputs: StudioOutput[]
  onOpenTool: (toolType: StudioToolType) => void
  hasSource: boolean
}
```

**Behavior**:
- Show tool grid with 7 tool buttons
- Display "Studio 输出将保存在此处" when `outputs.length === 0`
- Tools disabled when `!hasSource`
- Show output list when outputs exist

**Accessibility**:
- Each tool button has descriptive `aria-label`
- Disabled state properly announced
- Output list has `role="list"`

---

### AddSourceDialog Component

**Purpose**: Modal for adding new sources

**Props**:
```typescript
interface AddSourceDialogProps {
  open: boolean
  onClose: () => void
  onSubmit: (source: Omit<Source, 'id' | 'addedAt'>) => void
}
```

**Behavior**:
- Show document type selector (PDF, 网页, 文本, 视频, 音频)
- Name input field (required)
- Cancel and Confirm buttons
- Close on Escape key

**Accessibility**:
- Dialog has `role="dialog"` and `aria-modal="true"`
- Focus trapped within dialog
- Focus returns to trigger button on close

## State Machine Contract

### Application State Machine

**Machine ID**: `appMachine`

**States**:
```typescript
{
  idle: {
    empty: {},    // No sources added
    ready: {}     // Sources added, ready for interaction
  },
  chatting: {},   // Active conversation
  studio: {}      // Studio tool active
}
```

**Events**:
```typescript
type AppEvent =
  | { type: 'ADD_SOURCE'; source: Source }
  | { type: 'REMOVE_SOURCE'; sourceId: string }
  | { type: 'SEND_MESSAGE'; content: string }
  | { type: 'RECEIVE_RESPONSE'; message: Message }
  | { type: 'OPEN_STUDIO_TOOL'; toolType: StudioToolType }
  | { type: 'CLOSE_STUDIO_TOOL' }
```

**Guards**:
- `hasSources`: Check if sources array is not empty
- `hasValidInput`: Check if input is non-empty after trim

**Actions**:
- `addSourceToContext`: Add source to context.sources
- `removeSourceFromContext`: Remove source by ID
- `addMessageToContext`: Add message to context.messages
- `persistToStorage`: Save to localStorage

## Service Layer Contracts

### ChatService

**Interface**:
```typescript
interface ChatService {
  sendMessage(content: string, sources: Source[]): Promise<Message>
}
```

**Behavior**:
- Simulate 500-1500ms delay
- Generate contextual mock response
- Return Message object with assistant role

---

### StorageService

**Interface**:
```typescript
interface StorageService {
  getSources(): Source[]
  saveSources(sources: Source[]): void
  getMessages(): Message[]
  saveMessages(messages: Message[]): void
  getStudioOutputs(): StudioOutput[]
  saveStudioOutputs(outputs: StudioOutput[]): void
  clear(): void
}
```

**Behavior**:
- All operations synchronous
- Handle JSON parse errors gracefully
- Return empty arrays on missing keys

## Layout Contract

### ResizableLayout

**Structure**:
```
ResizablePanelGroup (horizontal)
├── ResizablePanel (left, default 20%, min 15%, max 30%)
│   └── SourcePanel
├── ResizableHandle
├── ResizablePanel (center, default 50%, min 40%)
│   └── ChatPanel
├── ResizableHandle
└── ResizablePanel (right, default 30%, min 20%, max 40%)
    └── StudioPanel
```

**Behavior**:
- Panels resizable by dragging handles
- Sizes persist in localStorage (key: `notebooklm:panel-sizes`)
- Responsive: collapse to single panel on mobile (<768px)
