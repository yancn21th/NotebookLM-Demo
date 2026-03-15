# UI Contract: NotebookLM-like 智能文档软件前端MVP

**Date**: 2026-03-15
**Feature**: 001-notebooklm-frontend-mvp

## Component Contracts

### SourcePanel

**Purpose**: 显示和管理来源列表

**Props**:
```typescript
{
  sources: Source[]
  onAddSource: (file: File) => void
  onSearch: (query: string) => void
}
```

**Behavior**:
- 显示"+ 添加来源"按钮
- 显示来源列表（文件名 + 类型图标）
- 提供搜索输入框
- 无来源时显示空状态提示

---

### ChatPanel

**Purpose**: 显示对话历史和输入框

**Props**:
```typescript
{
  messages: Message[]
  isLoading: boolean
  disabled: boolean
  onSendMessage: (content: string) => void
}
```

**Behavior**:
- 显示对话消息列表（用户/AI）
- 底部固定输入框
- disabled=true时禁用输入框并显示提示
- isLoading=true时显示加载指示器

---

### StudioPanel

**Purpose**: 显示Studio工具网格和生成结果

**Props**:
```typescript
{
  tools: StudioTool[]
  activeToolId: string | null
  generatedContent: string | null
  onSelectTool: (toolId: string) => void
  onBack: () => void
}
```

**Behavior**:
- 默认显示8个工具的网格布局
- 点击工具后显示生成进度
- 生成完成后在面板内显示结果
- 提供返回按钮回到工具列表
