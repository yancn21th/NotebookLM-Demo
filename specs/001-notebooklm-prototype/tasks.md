# Tasks: NotebookLM-like 智能文档软件原型

**Input**: Design documents from `/specs/001-notebooklm-prototype/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Not requested - focusing on MVP implementation only

**Organization**: Tasks grouped by user story for independent implementation. MVP focuses on P1 stories only.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2)
- Include exact file paths in descriptions

## Path Conventions

Single project structure: `src/`, `tests/` at repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Vite + React + TypeScript project with npm create vite
- [ ] T002 Install core dependencies: xstate @xstate/react react-router-dom
- [ ] T003 [P] Setup Tailwind CSS and PostCSS configuration
- [ ] T004 [P] Initialize shadcn/ui with npx shadcn-ui init
- [ ] T005 [P] Install shadcn/ui components: button input textarea dialog card scroll-area separator resizable
- [ ] T006 Create project directory structure: src/components/{layout,sources,chat,studio}, src/machines, src/services, src/types, src/lib

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Define TypeScript types in src/types/index.ts (Source, Message, StudioOutput, SourceType)
- [ ] T008 [P] Implement StorageService in src/services/storageService.ts (localStorage CRUD operations)
- [ ] T009 [P] Create mock data patterns in src/services/mockData.ts (response templates)
- [ ] T010 Implement XState app machine in src/machines/appMachine.ts (idle.empty, idle.ready, chatting, studio states)
- [ ] T011 Create ResizableLayout component in src/components/layout/ResizableLayout.tsx (3-panel structure)
- [ ] T012 Setup App.tsx with XState useMachine hook and ResizableLayout

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - 添加和管理文档来源 (Priority: P1) 🎯 MVP

**Goal**: Users can add document sources (PDF, web, text, video, audio) and see them listed in the left panel

**Independent Test**: Open app → Click "+ 添加来源" → Select document type → Enter name → Confirm → Verify source appears in left panel with correct icon and name

### Implementation for User Story 1

- [ ] T013 [P] [US1] Create SourcePanel component in src/components/sources/SourcePanel.tsx (empty state, source list, add button)
- [ ] T014 [P] [US1] Create AddSourceDialog component in src/components/sources/AddSourceDialog.tsx (type selector, name input, form validation)
- [ ] T015 [P] [US1] Create SourceList component in src/components/sources/SourceList.tsx (render sources with icons, delete action)
- [ ] T016 [US1] Implement ADD_SOURCE event handler in appMachine (generate UUID, timestamp, persist to localStorage)
- [ ] T017 [US1] Implement REMOVE_SOURCE event handler in appMachine (filter by ID, update localStorage)
- [ ] T018 [US1] Wire SourcePanel to App.tsx state machine (pass sources, send ADD_SOURCE/REMOVE_SOURCE events)
- [ ] T019 [US1] Add source type icons and styling with Tailwind CSS

**Checkpoint**: User Story 1 complete - can add/remove sources, data persists in localStorage

---

## Phase 4: User Story 2 - 与文档进行对话交互 (Priority: P1) 🎯 MVP

**Goal**: Users can chat with documents, see conversation history, get mock AI responses

**Independent Test**: With at least one source added → Type question in chat input → Press Enter → Verify message appears in history → Verify mock response appears after delay

### Implementation for User Story 2

- [ ] T020 [P] [US2] Create ChatPanel component in src/components/chat/ChatPanel.tsx (empty state, message list, input area)
- [ ] T021 [P] [US2] Create MessageList component in src/components/chat/MessageList.tsx (render user/assistant messages, auto-scroll)
- [ ] T022 [P] [US2] Create ChatInput component in src/components/chat/ChatInput.tsx (textarea, send button, Enter key handling)
- [ ] T023 [US2] Implement ChatService in src/services/chatService.ts (pattern matching, mock response generation, 500-1500ms delay)
- [ ] T024 [US2] Implement SEND_MESSAGE event handler in appMachine (add user message, transition to chatting state)
- [ ] T025 [US2] Implement RECEIVE_RESPONSE event handler in appMachine (add assistant message, persist to localStorage)
- [ ] T026 [US2] Wire ChatPanel to App.tsx state machine (pass messages, hasSource flag, isLoading state, send events)
- [ ] T027 [US2] Add empty state UI "添加来源即可开始使用" with upload button

**Checkpoint**: User Story 2 complete - full chat interaction with mock responses, messages persist

---

## Phase 5: User Story 3 - 网络搜索新来源 (Priority: P2) ⚠️ Post-MVP

**Goal**: Users can search for new sources using Web or Fast Research modes

**Independent Test**: Enter search query → Select search mode → Click search → Verify search UI responds

**Note**: This is P2 priority - implement only after MVP validation

### Implementation for User Story 3

- [ ] T028 [P] [US3] Create SearchBar component in src/components/sources/SearchBar.tsx (input, mode selector, search button)
- [ ] T029 [US3] Implement mock search service in src/services/searchService.ts (return mock search results)
- [ ] T030 [US3] Add SEARCH event to appMachine (trigger search, handle results)
- [ ] T031 [US3] Wire SearchBar to SourcePanel (integrate with existing UI)

**Checkpoint**: User Story 3 complete - search functionality working with mock results

---

## Phase 6: User Story 4 - 使用 Studio 工具集 (Priority: P3) ⚠️ Post-MVP

**Goal**: Users can access Studio tools and generate mock outputs

**Independent Test**: Click Studio tool icon → Verify tool dialog opens → Generate output → Verify output appears in Studio panel

**Note**: This is P3 priority - implement only after P1 and P2 validation

### Implementation for User Story 4

- [ ] T032 [P] [US4] Create StudioPanel component in src/components/studio/StudioPanel.tsx (empty state, tool grid, output list)
- [ ] T033 [P] [US4] Create ToolGrid component in src/components/studio/ToolGrid.tsx (7 tool buttons with icons)
- [ ] T034 [P] [US4] Create StudioToolDialog component in src/components/studio/StudioToolDialog.tsx (tool-specific UI)
- [ ] T035 [US4] Implement mock studio service in src/services/studioService.ts (generate mock outputs for each tool type)
- [ ] T036 [US4] Implement OPEN_STUDIO_TOOL event in appMachine (transition to studio state)
- [ ] T037 [US4] Implement GENERATE_OUTPUT event in appMachine (create output, persist to localStorage)
- [ ] T038 [US4] Wire StudioPanel to App.tsx state machine (pass outputs, hasSource flag, send events)

**Checkpoint**: User Story 4 complete - all Studio tools functional with mock outputs

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements affecting multiple user stories

- [ ] T039 [P] Add loading states and transitions across all components
- [ ] T040 [P] Implement error boundaries in src/components/ErrorBoundary.tsx
- [ ] T041 [P] Add keyboard shortcuts (Ctrl+K for add source, / for search)
- [ ] T042 Add responsive design for mobile (<768px) - collapse panels
- [ ] T043 [P] Optimize bundle size and lazy load Studio components
- [ ] T044 Add accessibility improvements (ARIA labels, focus management)
- [ ] T045 Create README.md with quickstart instructions
- [ ] T046 Test all acceptance scenarios from spec.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational - MVP critical
- **User Story 2 (Phase 4)**: Depends on Foundational - MVP critical
- **User Story 3 (Phase 5)**: Depends on Foundational - Post-MVP (P2)
- **User Story 4 (Phase 6)**: Depends on Foundational - Post-MVP (P3)
- **Polish (Phase 7)**: Depends on implemented user stories

### User Story Dependencies

- **User Story 1 (P1)**: Independent - can start after Foundational
- **User Story 2 (P1)**: Independent - can start after Foundational (works with or without US1)
- **User Story 3 (P2)**: Independent - extends US1 but doesn't break it
- **User Story 4 (P3)**: Independent - works with sources from US1

### Within Each User Story

- Components marked [P] can be built in parallel
- State machine events depend on component completion
- Wiring to App.tsx is final step for each story

### Parallel Opportunities

**Phase 1 (Setup)**: T003, T004, T005 can run in parallel after T001-T002

**Phase 2 (Foundational)**: T008, T009 can run in parallel after T007

**Phase 3 (US1)**: T013, T014, T015 can run in parallel

**Phase 4 (US2)**: T020, T021, T022 can run in parallel

**Phase 5 (US3)**: T028 standalone

**Phase 6 (US4)**: T032, T033, T034 can run in parallel

**Phase 7 (Polish)**: T039, T040, T041, T043, T044 can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all components for User Story 1 together:
Task: "Create SourcePanel component in src/components/sources/SourcePanel.tsx"
Task: "Create AddSourceDialog component in src/components/sources/AddSourceDialog.tsx"
Task: "Create SourceList component in src/components/sources/SourceList.tsx"

# Then wire them together sequentially:
Task: "Implement ADD_SOURCE event handler in appMachine"
Task: "Wire SourcePanel to App.tsx state machine"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2 Only) 🎯 RECOMMENDED

1. ✅ Complete Phase 1: Setup (T001-T006)
2. ✅ Complete Phase 2: Foundational (T007-T012) - CRITICAL
3. ✅ Complete Phase 3: User Story 1 (T013-T019) - Add/manage sources
4. ✅ Complete Phase 4: User Story 2 (T020-T027) - Chat interaction
5. **STOP and VALIDATE**: Test both stories independently
6. Deploy/demo MVP for local validation

**MVP Scope**: 27 tasks (T001-T027)
**Estimated effort**: 2-3 days for experienced developer

### Incremental Delivery (After MVP Validation)

1. MVP deployed and validated ✅
2. Add User Story 3 (T028-T031) → Test → Deploy (search functionality)
3. Add User Story 4 (T032-T038) → Test → Deploy (Studio tools)
4. Add Polish (T039-T046) → Final validation → Production ready

### Parallel Team Strategy

With 2 developers after Foundational phase:

1. Both complete Setup + Foundational together (T001-T012)
2. Split user stories:
   - Developer A: User Story 1 (T013-T019)
   - Developer B: User Story 2 (T020-T027)
3. Integrate and test together
4. Both work on Polish (T039-T046)

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to user story for traceability
- Each user story independently testable
- MVP = Phase 1 + 2 + 3 + 4 (27 tasks)
- Post-MVP = Phase 5 + 6 + 7 (19 tasks)
- Total: 46 tasks
- Commit after each task or logical group
- Stop at checkpoints to validate independently
- Focus on MVP first for local validation as requested

