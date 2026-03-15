# Quickstart Guide: NotebookLM-like 智能文档软件原型

**Date**: 2026-03-15

## Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Setup

### 1. Initialize Project

```bash
npm create vite@latest notebooklm-prototype -- --template react-ts
cd notebooklm-prototype
npm install
```

### 2. Install Dependencies

```bash
# Core dependencies
npm install react-router-dom xstate @xstate/react

# shadcn/ui setup
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# shadcn/ui CLI
npx shadcn-ui@latest init
```

### 3. Install shadcn/ui Components

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add card
npx shadcn-ui@latest add scroll-area
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add resizable
```

### 4. Install Testing Tools

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── ResizableLayout.tsx
│   ├── sources/
│   │   ├── SourcePanel.tsx
│   │   └── AddSourceDialog.tsx
│   ├── chat/
│   │   ├── ChatPanel.tsx
│   │   ├── MessageList.tsx
│   │   └── ChatInput.tsx
│   └── studio/
│       ├── StudioPanel.tsx
│       └── ToolGrid.tsx
├── machines/
│   └── appMachine.ts
├── services/
│   ├── chatService.ts
│   ├── storageService.ts
│   └── mockData.ts
├── types/
│   └── index.ts
├── lib/
│   └── utils.ts
├── App.tsx
└── main.tsx
```

## Development Workflow

### 1. Start Development Server

```bash
npm run dev
```

Open http://localhost:5173

### 2. Run Tests

```bash
npm run test
```

### 3. Build for Production

```bash
npm run build
npm run preview
```

## Key Implementation Steps

### Step 1: Define Types

Create `src/types/index.ts`:

```typescript
export type SourceType = 'pdf' | 'web' | 'text' | 'video' | 'audio'

export interface Source {
  id: string
  type: SourceType
  name: string
  addedAt: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}
```

### Step 2: Create State Machine

Create `src/machines/appMachine.ts` with XState machine definition.

### Step 3: Build Storage Service

Create `src/services/storageService.ts` with localStorage operations.

### Step 4: Implement Components

Build components in order:
1. ResizableLayout (layout foundation)
2. SourcePanel (P1 feature)
3. ChatPanel (P1 feature)
4. StudioPanel (P3 feature)

### Step 5: Wire Everything Together

Connect components to state machine in `App.tsx`.

## Testing Strategy

### Unit Tests

Test individual components and services:

```bash
# Test storage service
npm run test -- storageService.test.ts

# Test components
npm run test -- SourcePanel.test.tsx
```

### Integration Tests

Test state machine transitions and component interactions.

## Troubleshooting

**Issue**: shadcn/ui components not found
**Solution**: Run `npx shadcn-ui@latest init` and ensure components are added

**Issue**: localStorage quota exceeded
**Solution**: Implement data cleanup or limit stored items

**Issue**: State machine not updating UI
**Solution**: Verify `useMachine` hook is used correctly

## Next Steps

After basic setup:
1. Implement mock data responses
2. Add animations and transitions
3. Improve accessibility
4. Add error boundaries
5. Optimize performance
