# Research: NotebookLM-like 智能文档软件原型

**Date**: 2026-03-15
**Phase**: 0 - Outline & Research

## Technology Stack Decisions

### 1. React + TypeScript + Vite

**Decision**: Use React 18 with TypeScript and Vite as build tool

**Rationale**:
- React provides component-based architecture ideal for complex UI
- TypeScript ensures type safety and better developer experience
- Vite offers fast HMR and optimal build performance
- Excellent integration with shadcn/ui ecosystem

**Alternatives considered**:
- Vue 3: Good option but smaller shadcn ecosystem
- Next.js: Overkill for frontend-only prototype without SSR needs
- Create React App: Slower build times, being deprecated

### 2. shadcn/ui Component Library

**Decision**: Use shadcn/ui with Tailwind CSS for UI components

**Rationale**:
- Copy-paste components provide full control and customization
- Built on Radix UI primitives for accessibility
- Tailwind CSS enables rapid styling without CSS files
- ResizablePanelGroup component perfect for 3-panel layout

**Alternatives considered**:
- Material-UI: Heavier bundle, less customizable
- Ant Design: Opinionated styling, harder to match design
- Chakra UI: Good but lacks resizable panel component

### 3. XState for State Management

**Decision**: Use XState for application state machine

**Rationale**:
- Explicit state machine modeling prevents invalid states
- Visual tooling for debugging state transitions
- Perfect for complex UI flows (empty → has sources → chatting)
- TypeScript integration for type-safe state

**Alternatives considered**:
- Zustand: Simpler but requires manual state machine logic
- Redux Toolkit: More boilerplate, overkill for prototype
- Context + useReducer: No state machine visualization

### 4. localStorage for Data Persistence

**Decision**: Use browser localStorage for mock data storage

**Rationale**:
- Simple API, no backend needed
- Data persists across page refreshes
- Sufficient for prototype scope
- Easy to implement CRUD operations

**Alternatives considered**:
- In-memory only: Poor UX, data lost on refresh
- IndexedDB: Overcomplicated for simple data needs
- sessionStorage: Data lost when tab closes

## Best Practices

### Component Architecture

**Pattern**: Atomic Design with feature-based organization

**Structure**:
```
components/
├── layout/      # Resizable panels, main layout
├── sources/     # Source list, add source dialog
├── chat/        # Message list, input, empty state
└── studio/      # Tool grid, tool dialogs
```

**Rationale**: Clear separation of concerns, easy to locate and test components

### State Machine Design

**States**:
- `idle.empty`: No sources added
- `idle.ready`: Sources added, waiting for interaction
- `chatting`: User actively in conversation
- `studio.active`: Studio tool in use

**Events**:
- `ADD_SOURCE`: Transition from empty to ready
- `SEND_MESSAGE`: Transition to chatting
- `OPEN_TOOL`: Transition to studio.active

### Mock Data Strategy

**Approach**: Service layer with predefined responses

**Implementation**:
```typescript
// services/mockData.ts
export const mockResponses = {
  greetings: [...],
  questions: [...],
  errors: [...]
}

// services/chatService.ts
export const sendMessage = (message: string): Promise<Response> => {
  // Match patterns and return mock response
  // Simulate 500ms-1s delay for realism
}
```

**Rationale**: Centralized mock data, easy to extend, realistic timing

### Testing Strategy

**Focus areas**:
1. Component rendering and user interactions
2. State machine transitions
3. localStorage operations
4. Mock service responses

**Tools**: Vitest + React Testing Library + @xstate/test

## Integration Patterns

### shadcn/ui Components to Use

**Core components**:
- `ResizablePanelGroup` / `ResizablePanel`: Main 3-panel layout
- `Button`: All interactive buttons
- `Input` / `Textarea`: Chat input, search
- `Dialog`: Add source, tool modals
- `ScrollArea`: Message history, source list
- `Card`: Source items, studio tools
- `Separator`: Visual dividers

### XState Integration with React

**Pattern**: Use `@xstate/react` hooks

```typescript
import { useMachine } from '@xstate/react'
import { appMachine } from './machines/appMachine'

function App() {
  const [state, send] = useMachine(appMachine)
  // Use state.matches() for conditional rendering
  // Use send() for state transitions
}
```

### localStorage Schema

**Keys**:
- `notebooklm:sources`: Array of source objects
- `notebooklm:messages`: Array of message objects
- `notebooklm:studio-outputs`: Array of studio output objects

**Format**: JSON serialized objects with timestamps

## Performance Considerations

**Optimization strategies**:
1. React.memo for expensive components
2. Virtual scrolling for long message lists (if needed)
3. Debounce search input
4. Lazy load Studio tool components
5. Code splitting by route (if routing added)

**Constraints**:
- Keep bundle size < 500KB gzipped
- Initial render < 1s on 3G connection
- Smooth 60fps animations

## Accessibility Requirements

**WCAG 2.1 Level AA compliance**:
- Keyboard navigation for all interactions
- ARIA labels for icon buttons
- Focus management in dialogs
- Screen reader announcements for state changes
- Sufficient color contrast (4.5:1 minimum)

**shadcn/ui benefits**: Built on Radix UI with accessibility baked in
