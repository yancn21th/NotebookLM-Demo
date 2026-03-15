# Research: NotebookLM-like 智能文档软件前端MVP

**Date**: 2026-03-15
**Feature**: 001-notebooklm-frontend-mvp

## Research Questions

### 1. 状态机库选择 (XState vs Zustand vs Context API)

**Decision**: XState

**Rationale**:
- XState提供可视化状态图，便于理解复杂的应用状态流转
- 内置状态历史和事件日志，便于调试
- 类型安全的状态转换，减少运行时错误
- 适合管理多个相互依赖的状态（空状态、已添加来源、对话中、生成内容中等）

**Alternatives Considered**:
- Zustand: 更轻量但缺乏状态机的形式化约束
- Context API: 原生但需要手动管理状态转换逻辑

### 2. shadcn/ui 组件集成最佳实践

**Decision**: 使用shadcn CLI初始化，按需添加组件

**Rationale**:
- shadcn/ui是复制到项目的组件，完全可定制
- 基于Radix UI，无障碍性好
- 与Tailwind CSS深度集成
- 需要的核心组件：Button, Input, Card, Dialog, Tabs, ScrollArea

**Alternatives Considered**:
- 完整UI库（Ant Design/MUI）：过重，不符合MVP需求
- 纯手写组件：开发时间长，无障碍性难保证

### 3. localStorage数据持久化策略

**Decision**: 使用JSON序列化存储，按模块分key

**Rationale**:
- 简单直接，无需额外依赖
- 按模块分key（sources, messages, settings）便于管理
- 使用try-catch处理quota exceeded错误
- 数据结构：`{ sources: Source[], messages: Message[], settings: {} }`

**Alternatives Considered**:
- IndexedDB: 过于复杂，MVP不需要大量数据存储
- SessionStorage: 刷新后数据丢失，不符合需求

### 4. 关键词匹配响应引擎设计

**Decision**: 简单的关键词-模板映射 + 默认回退

**Rationale**:
- 预定义关键词列表（如"总结"、"分析"、"解释"等）
- 每个关键词对应多个模板响应，随机选择增加真实感
- 未匹配时返回通用回答引导用户
- 响应中包含来源引用（随机选择已添加的来源）

**Alternatives Considered**:
- 正则表达式匹配：过于复杂，维护困难
- 固定问答对：缺乏灵活性

### 5. 文件类型图标方案

**Decision**: 使用lucide-react图标库

**Rationale**:
- shadcn推荐的图标库
- 包含所需的文件类型图标（FileText, Globe, Video, Music等）
- 轻量且与shadcn风格一致

**Alternatives Considered**:
- React Icons: 图标过多，bundle size大
- 自定义SVG: 需要设计资源
