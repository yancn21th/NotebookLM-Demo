# Implementation Plan: NotebookLM-like 智能文档软件前端MVP

**Branch**: `001-notebooklm-frontend-mvp` | **Date**: 2026-03-15 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-notebooklm-frontend-mvp/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

构建一个类似NotebookLM的纯前端MVP应用，支持用户添加多种类型的来源文件（PDF、网页、文本、视频、音频），通过AI对话交互分析文档内容，并提供Studio工具生成多种形式的内容（音频概述、演示文稿、摘要等）。应用使用状态机管理交互流程，shadcn组件库构建UI，localStorage持久化数据，所有AI响应通过关键词匹配的模板机制模拟。

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.x
**Primary Dependencies**: React, shadcn/ui, XState (状态机), Tailwind CSS
**Storage**: localStorage (浏览器本地存储)
**Testing**: Vitest + React Testing Library
**Target Platform**: 现代浏览器 (Chrome, Firefox, Safari, Edge)
**Project Type**: 单页应用 (SPA)
**Performance Goals**: 首屏加载 < 2秒，交互响应 < 100ms
**Constraints**: 纯前端无后端，文件仅记录元数据不读取内容，AI响应完全模拟
**Scale/Scope**: 支持20+来源文件，8种Studio工具，完整对话历史持久化

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Initial Status**: ✅ PASS - 项目当前无constitution约束，可以自由选择技术栈和架构模式。

**Post-Phase 1 Status**: ✅ PASS - 设计方案符合标准React SPA最佳实践，无违规项。

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── components/          # shadcn UI组件和自定义组件
│   ├── ui/             # shadcn基础组件
│   ├── SourcePanel.tsx # 来源面板
│   ├── ChatPanel.tsx   # 对话面板
│   └── StudioPanel.tsx # Studio工具面板
├── lib/
│   ├── state-machine.ts # XState状态机定义
│   ├── storage.ts       # localStorage封装
│   └── response-engine.ts # 关键词匹配响应引擎
├── types/
│   ├── source.ts        # Source类型定义
│   ├── message.ts       # Message类型定义
│   └── studio.ts        # StudioTool类型定义
├── App.tsx              # 主应用组件
└── main.tsx             # 入口文件

tests/
├── unit/                # 单元测试
└── integration/         # 集成测试
```

**Structure Decision**: 采用标准React SPA结构，组件按功能模块划分（来源管理、对话、Studio），状态机和存储逻辑独立封装在lib目录，类型定义集中管理便于维护。

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
