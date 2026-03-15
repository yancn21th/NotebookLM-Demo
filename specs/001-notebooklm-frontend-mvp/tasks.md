# Tasks: NotebookLM-like 智能文档软件前端MVP

**Input**: Design documents from `/specs/001-notebooklm-frontend-mvp/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: 本项目未明确要求测试，因此任务列表不包含测试任务。

**Organization**: 任务按用户故事分组，每个故事可独立实现和测试。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 可并行执行（不同文件，无依赖）
- **[Story]**: 任务所属用户故事（US1, US2, US3, US4）
- 包含具体文件路径

## Path Conventions

- 单页应用结构：`src/`, `tests/` 位于仓库根目录

---

## Phase 1: Setup (共享基础设施)

**Purpose**: 项目初始化和基础结构

- [ ] T001 初始化React + TypeScript + Vite项目
- [ ] T002 安装核心依赖：react, react-dom, typescript, vite
- [ ] T003 [P] 配置Tailwind CSS
- [ ] T004 [P] 初始化shadcn/ui并添加基础组件（button, input, card, dialog, tabs, scroll-area）
- [ ] T005 [P] 安装XState和lucide-react
- [ ] T006 [P] 配置Vitest和React Testing Library
- [ ] T007 创建项目目录结构：src/components/, src/lib/, src/types/

---

## Phase 2: Foundational (阻塞性前置条件)

**Purpose**: 所有用户故事依赖的核心基础设施

**⚠️ CRITICAL**: 此阶段必须完成后才能开始任何用户故事

- [ ] T008 [P] 定义Source类型在src/types/source.ts
- [ ] T009 [P] 定义Message类型在src/types/message.ts
- [ ] T010 [P] 定义StudioTool类型在src/types/studio.ts
- [ ] T011 实现localStorage封装在src/lib/storage.ts（支持sources, messages, settings的读写）
- [ ] T012 实现XState状态机在src/lib/state-machine.ts（定义empty, ready, chatting, studio, generating状态及转换）
- [ ] T013 [P] 实现关键词匹配响应引擎在src/lib/response-engine.ts（关键词映射、模板响应、1-2秒延迟）

**Checkpoint**: 基础设施就绪 - 用户故事实现可以并行开始

---

## Phase 3: User Story 1 - 添加和管理来源 (Priority: P1) 🎯 MVP

**Goal**: 用户可以添加不同类型的来源文件并查看列表

**Independent Test**: 点击"添加来源"按钮，选择文件，文件出现在左侧面板列表中

### Implementation for User Story 1

- [ ] T014 [P] [US1] 创建SourcePanel组件在src/components/SourcePanel.tsx（显示来源列表、添加按钮、搜索框）
- [ ] T015 [P] [US1] 创建shadcn UI基础组件：Button, Card, Input, Dialog在src/components/ui/
- [ ] T016 [US1] 实现文件选择和元数据提取逻辑在SourcePanel组件中（仅记录name, type, size）
- [ ] T017 [US1] 实现来源列表渲染，包含文件类型图标（使用lucide-react）
- [ ] T018 [US1] 集成localStorage持久化来源数据
- [ ] T019 [US1] 实现空状态提示UI
- [ ] T020 [US1] 连接XState状态机：ADD_SOURCE事件触发empty→ready转换

**Checkpoint**: 用户故事1完整可用，可独立测试来源管理功能

---

## Phase 4: User Story 2 - 与AI对话交互 (Priority: P1)

**Goal**: 用户可以输入问题并接收模拟AI响应

**Independent Test**: 添加来源后，在输入框输入问题，对话区域显示问答内容

### Implementation for User Story 2

- [ ] T021 [P] [US2] 创建ChatPanel组件在src/components/ChatPanel.tsx（消息列表、输入框）
- [ ] T022 [US2] 实现消息列表渲染（区分用户/AI消息样式）
- [ ] T023 [US2] 实现输入框组件，支持禁用状态和提示文本
- [ ] T024 [US2] 集成response-engine：发送消息时调用关键词匹配引擎
- [ ] T025 [US2] 实现加载状态指示器（1-2秒延迟期间显示）
- [ ] T026 [US2] 实现输入框禁用逻辑（无来源时禁用并显示提示）
- [ ] T027 [US2] 集成localStorage持久化对话历史
- [ ] T028 [US2] 连接XState状态机：SEND_MESSAGE和RECEIVE_RESPONSE事件

**Checkpoint**: 用户故事2完整可用，可独立测试对话功能

---

## Phase 5: User Story 3 - 使用Studio工具生成内容 (Priority: P2)

**Goal**: 用户可以访问Studio面板并使用内容生成工具

**Independent Test**: 点击Studio标签，看到工具网格，点击工具后显示生成流程和结果

### Implementation for User Story 3

- [ ] T029 [P] [US3] 创建StudioPanel组件在src/components/StudioPanel.tsx（工具网格、结果显示）
- [ ] T030 [US3] 定义8种Studio工具的配置数据（音频概述、演示文稿、摘要、提纲、简报、信息图、数据表格、数据图表）
- [ ] T031 [US3] 实现工具网格布局（使用Card组件）
- [ ] T032 [US3] 实现工具点击处理和生成流程模拟（2-3秒延迟）
- [ ] T033 [US3] 实现生成结果显示UI（替换工具网格或侧边显示）
- [ ] T034 [US3] 实现返回按钮回到工具列表
- [ ] T035 [US3] 连接XState状态机：START_GENERATION和COMPLETE_GENERATION事件

**Checkpoint**: 用户故事3完整可用，可独立测试Studio功能

---

## Phase 6: User Story 4 - 搜索来源内容 (Priority: P3)

**Goal**: 用户可以搜索和过滤来源列表

**Independent Test**: 在来源面板搜索框输入关键词，列表实时过滤

### Implementation for User Story 4

- [ ] T036 [US4] 在SourcePanel组件中实现搜索过滤逻辑
- [ ] T037 [US4] 实现搜索结果为空时的提示UI
- [ ] T038 [US4] 优化搜索性能（防抖处理）

**Checkpoint**: 用户故事4完整可用，所有核心功能已实现

---

## Phase 7: 主应用集成

**Purpose**: 整合所有组件到主应用

- [ ] T039 创建App.tsx主应用组件，集成SourcePanel、ChatPanel、StudioPanel
- [ ] T040 实现Tabs组件切换"对话"和"Studio"视图
- [ ] T041 实现应用布局（左侧来源面板、右侧内容区域）
- [ ] T042 连接XState状态机到App组件，管理全局状态
- [ ] T043 实现应用初始化逻辑（从localStorage加载数据）
- [ ] T044 创建main.tsx入口文件

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: 优化和完善

- [ ] T045 [P] 添加响应式布局支持（移动端适配）
- [ ] T046 [P] 优化UI细节和动画效果
- [ ] T047 [P] 处理边界情况：文件类型验证、localStorage quota exceeded
- [ ] T048 [P] 添加错误提示和用户反馈
- [ ] T049 代码审查和重构
- [ ] T050 验证quickstart.md中的所有场景

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: 无依赖 - 可立即开始
- **Foundational (Phase 2)**: 依赖Setup完成 - 阻塞所有用户故事
- **User Stories (Phase 3-6)**: 全部依赖Foundational完成
  - 用户故事可并行进行（如有多人）
  - 或按优先级顺序执行（P1 → P1 → P2 → P3）
- **主应用集成 (Phase 7)**: 依赖至少US1和US2完成
- **Polish (Phase 8)**: 依赖所有期望的用户故事完成

### User Story Dependencies

- **User Story 1 (P1)**: Foundational完成后可开始 - 无其他故事依赖
- **User Story 2 (P1)**: Foundational完成后可开始 - 依赖US1（需要来源数据）
- **User Story 3 (P2)**: Foundational完成后可开始 - 依赖US1（需要来源数据）
- **User Story 4 (P3)**: 依赖US1完成（扩展来源面板功能）

### Within Each User Story

- 类型定义在Foundational阶段完成
- 组件创建可并行
- 状态机集成在组件完成后
- 每个故事完成后验证独立功能

### Parallel Opportunities

- Setup阶段所有标记[P]的任务可并行
- Foundational阶段所有标记[P]的任务可并行
- US1和US3可并行开发（不同组件）
- US2依赖US1但可在US1完成后立即开始
- Polish阶段所有标记[P]的任务可并行

---

## Parallel Example: User Story 1

```bash
# 并行创建US1的组件和UI元素：
Task: "创建SourcePanel组件在src/components/SourcePanel.tsx"
Task: "创建shadcn UI基础组件在src/components/ui/"
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2)

1. 完成Phase 1: Setup
2. 完成Phase 2: Foundational（关键 - 阻塞所有故事）
3. 完成Phase 3: User Story 1（来源管理）
4. 完成Phase 4: User Story 2（对话交互）
5. 完成Phase 7: 主应用集成（US1+US2）
6. **停止并验证**: 测试MVP功能（添加来源 + 对话）
7. 可部署/演示

### Incremental Delivery

1. Setup + Foundational → 基础就绪
2. 添加US1 → 独立测试 → 可演示来源管理
3. 添加US2 → 独立测试 → 部署/演示MVP（来源+对话）
4. 添加US3 → 独立测试 → 部署/演示（增加Studio功能）
5. 添加US4 → 独立测试 → 部署/演示（完整功能）
6. 每个故事增加价值而不破坏已有功能

### Parallel Team Strategy

多人协作时：

1. 团队共同完成Setup + Foundational
2. Foundational完成后：
   - 开发者A: User Story 1
   - 开发者B: User Story 3（可与US1并行）
   - 开发者C: 准备US2（等待US1完成）
3. 故事独立完成并集成

---

## Notes

- [P]任务 = 不同文件，无依赖
- [Story]标签将任务映射到特定用户故事以便追踪
- 每个用户故事应可独立完成和测试
- 在任何检查点停止以独立验证故事
- 避免：模糊任务、同文件冲突、破坏独立性的跨故事依赖
- 提交频率：每完成一个任务或逻辑组后提交
