# Data Model: NotebookLM-like 智能文档软件前端MVP

**Date**: 2026-03-15
**Feature**: 001-notebooklm-frontend-mvp

## Core Entities

### Source (来源)

代表用户添加的文档或媒体文件。

**Fields**:
- `id`: string (UUID)
- `name`: string (文件名)
- `type`: 'pdf' | 'web' | 'text' | 'video' | 'audio'
- `size`: number (字节)
- `addedAt`: Date (添加时间)
- `summary`: string (模拟的内容摘要)

**Validation**:
- name必须非空
- type必须是5种类型之一
- size必须为正数

**Relationships**:
- 一个Source可以被多个Message引用

---

### Message (对话消息)

代表对话中的一条消息。

**Fields**:
- `id`: string (UUID)
- `role`: 'user' | 'assistant'
- `content`: string (消息内容)
- `timestamp`: Date
- `sourceRefs`: string[] (引用的来源ID列表)

**Validation**:
- content必须非空
- role必须是user或assistant
- sourceRefs中的ID必须存在于sources中

**Relationships**:
- 多个Message可以引用同一个Source

---

### StudioTool (Studio工具)

代表Studio中的内容生成工具。

**Fields**:
- `id`: string
- `name`: string (工具名称，如"音频概述")
- `icon`: string (图标名称)
- `description`: string (工具描述)
- `status`: 'idle' | 'generating' | 'completed'

**Validation**:
- name必须非空
- status必须是3种状态之一

**State Transitions**:
- idle → generating (用户点击工具)
- generating → completed (生成完成)
- completed → idle (用户返回工具列表)

---

## Application State Machine

应用的全局状态由XState管理。

**States**:
- `empty`: 无来源状态（初始状态）
- `ready`: 已添加来源，可以对话
- `chatting`: 对话进行中（等待AI响应）
- `studio`: Studio面板激活
- `generating`: Studio工具生成内容中

**Events**:
- `ADD_SOURCE`: 添加来源
- `SEND_MESSAGE`: 发送消息
- `RECEIVE_RESPONSE`: 接收AI响应
- `SWITCH_TO_STUDIO`: 切换到Studio
- `SWITCH_TO_CHAT`: 切换到对话
- `START_GENERATION`: 开始生成内容
- `COMPLETE_GENERATION`: 完成生成

**Transitions**:
- empty + ADD_SOURCE → ready
- ready + SEND_MESSAGE → chatting
- chatting + RECEIVE_RESPONSE → ready
- ready + SWITCH_TO_STUDIO → studio
- studio + SWITCH_TO_CHAT → ready
- studio + START_GENERATION → generating
- generating + COMPLETE_GENERATION → studio

---

## Storage Schema

localStorage中的数据结构：

```typescript
{
  "notebooklm:sources": Source[],
  "notebooklm:messages": Message[],
  "notebooklm:settings": {
    lastActiveView: 'chat' | 'studio'
  }
}
```
