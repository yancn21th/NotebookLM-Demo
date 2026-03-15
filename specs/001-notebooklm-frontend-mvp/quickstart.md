# Quickstart: NotebookLM-like 智能文档软件前端MVP

**Date**: 2026-03-15
**Feature**: 001-notebooklm-frontend-mvp

## Prerequisites

- Node.js 18+
- npm or pnpm

## Setup

```bash
# 安装依赖
npm install

# 初始化shadcn/ui
npx shadcn-ui@latest init

# 添加所需组件
npx shadcn-ui@latest add button input card dialog tabs scroll-area

# 安装其他依赖
npm install xstate lucide-react
```

## Development

```bash
# 启动开发服务器
npm run dev

# 运行测试
npm run test

# 构建生产版本
npm run build
```

## Project Structure

```
src/
├── components/       # UI组件
├── lib/             # 状态机、存储、响应引擎
├── types/           # TypeScript类型定义
├── App.tsx          # 主应用
└── main.tsx         # 入口
```

## Key Features

1. **添加来源**: 点击"+ 添加来源"上传文件（仅记录元数据）
2. **AI对话**: 输入问题，系统通过关键词匹配返回模拟响应
3. **Studio工具**: 切换到Studio标签，选择工具生成内容
4. **数据持久化**: 所有数据自动保存到localStorage

## Testing

```bash
# 单元测试
npm run test:unit

# 集成测试
npm run test:integration
```
