import { useState } from 'react'
import {
  ArrowLeft,
  BarChart2,
  ClipboardList,
  FileText,
  Headphones,
  LineChart,
  List,
  Loader2,
  Presentation,
  Table,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { StudioTool } from '@/types/studio'
import { STUDIO_TOOLS } from '@/types/studio'

interface StudioPanelProps {
  tools: StudioTool[]
  activeToolId: string | null
  generatedContent: string | null
  onSelectTool: (toolId: string) => void
  onBack: () => void
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Headphones,
  Presentation,
  FileText,
  List,
  ClipboardList,
  BarChart2,
  Table,
  LineChart,
}

function ToolIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] ?? FileText
  return <Icon className={className} />
}

const GENERATED_CONTENT_MAP: Record<string, string> = {
  'audio-overview':
    '🎧 **音频概述已生成**\n\n已根据您的文档内容生成音频摘要脚本。\n\n**摘要内容（00:00 - 03:45）**\n\n欢迎收听本文档的音频概述。本文档主要涵盖三个核心领域：首先是背景与目标，其次是实施方案与方法论，最后是预期成果与建议。\n\n关键洞察包括：项目的核心价值主张、主要挑战与解决策略，以及下一步行动计划。',
  presentation:
    '📊 **演示文稿已生成**\n\n**幻灯片大纲（共8页）**\n\n1. 封面页 - 主题与日期\n2. 议程概览\n3. 背景与问题陈述\n4. 核心发现（数据可视化）\n5. 解决方案架构\n6. 实施时间线\n7. 预期成果与KPI\n8. 总结与Q&A',
  summary:
    '📄 **文档摘要**\n\n本文档探讨了核心业务挑战及其解决方案。\n\n**主要发现**：\n• 当前系统存在效率瓶颈，需要优化\n• 用户需求快速变化，系统灵活性不足\n• 数据整合成本高，决策周期长\n\n**建议措施**：\n• 采用模块化架构提升灵活性\n• 引入自动化工具减少人工干预\n• 建立统一数据平台优化决策流程\n\n**结论**：实施推荐方案预计可提升整体效率30%以上。',
  outline:
    '📋 **文档提纲**\n\n**一、引言**\n   1.1 背景介绍\n   1.2 问题定义\n   1.3 研究目标\n\n**二、现状分析**\n   2.1 市场环境\n   2.2 竞争格局\n   2.3 内部评估\n\n**三、解决方案**\n   3.1 方案A：短期优化\n   3.2 方案B：长期重构\n   3.3 方案比较与推荐\n\n**四、实施计划**\n   4.1 阶段规划\n   4.2 资源需求\n   4.3 风险管理\n\n**五、结论与展望**',
  briefing:
    '📌 **执行简报**\n\n**日期**：2026-03-15\n**状态**：已审阅\n\n**核心议题**\n文档揭示了三大关键机遇，需要管理层在本季度做出战略决策。\n\n**关键数据**\n• ROI预测：18个月内回收投资\n• 风险等级：中等（已识别缓解措施）\n• 资源需求：2-3名专职人员\n\n**建议行动**\n✅ 立即：批准概念验证项目\n⏰ 本月：完成团队组建\n📅 本季度：交付MVP版本',
  infographic:
    '📈 **信息图数据**\n\n**关键指标可视化**\n\n┌─────────────────────────────┐\n│  效率提升        ████████ 80%│\n│  成本降低        ██████  60% │\n│  用户满意度      █████   50% │\n│  错误率减少      █████████90%│\n└─────────────────────────────┘\n\n**时间线**\n Q1 → 规划  Q2 → 开发  Q3 → 测试  Q4 → 上线\n\n**核心数据点**：20+ 来源分析，8种工具，100% 数据安全',
  'data-table':
    '📊 **数据表格**\n\n| 指标 | 当前值 | 目标值 | 差距 | 状态 |\n|------|--------|--------|------|------|\n| 响应时间 | 2.3s | <1s | -1.3s | ⚠️ |\n| 错误率 | 3.2% | <1% | -2.2% | ⚠️ |\n| 用户留存 | 68% | >80% | +12% | ⚠️ |\n| NPS分数 | 42 | >60 | +18 | 📈 |\n| 覆盖率 | 45% | >70% | +25% | 📈 |\n\n共提取 15 个数据点，5 个关键指标',
  'data-chart':
    '📉 **数据趋势图表**\n\n**月度增长趋势（近6个月）**\n\n100 ┤\n 90 ┤              ╭──●\n 80 ┤         ╭───╯\n 70 ┤    ╭────╯\n 60 ┤●───╯\n 50 ┤\n    └──────────────────\n     1月  2月  3月  4月  5月  6月\n\n• 累计增长率：**+67%**\n• 环比增速：**+12%/月**\n• 预测下季度：**突破100**',
}

export function StudioPanel({
  tools,
  activeToolId,
  generatedContent,
  onSelectTool,
  onBack,
}: StudioPanelProps) {
  const [activeTools, setActiveTools] = useState<StudioTool[]>(tools)

  const activeTool = activeTools.find((t) => t.id === activeToolId)

  function handleSelectTool(toolId: string) {
    setActiveTools((prev) =>
      prev.map((t) => (t.id === toolId ? { ...t, status: 'generating' } : t)),
    )
    onSelectTool(toolId)
  }

  // Show generating state
  if (activeTool && activeTool.status === 'generating') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
        <div className="rounded-full bg-muted p-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <div className="text-center">
          <p className="font-medium">正在生成{activeTool.name}...</p>
          <p className="text-sm text-muted-foreground mt-1">请稍候，通常需要2-3秒</p>
        </div>
      </div>
    )
  }

  // Show generated result
  if (generatedContent && activeToolId) {
    const content = GENERATED_CONTENT_MAP[activeToolId] ?? generatedContent
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b p-4">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h3 className="font-medium text-sm">
            {activeTools.find((t) => t.id === activeToolId)?.name ?? '生成结果'}
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-6">
            <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{content}</pre>
          </div>
        </ScrollArea>
      </div>
    )
  }

  // Show tool grid
  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <h3 className="font-semibold text-sm">Studio 工具</h3>
        <p className="text-xs text-muted-foreground mt-1">选择工具以生成内容</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="grid grid-cols-2 gap-3 p-4">
          {STUDIO_TOOLS.map((tool) => (
            <Card
              key={tool.id}
              className="cursor-pointer hover:border-primary/50 hover:shadow-sm transition-all"
              onClick={() => handleSelectTool(tool.id)}
            >
              <CardHeader className="pb-2 pt-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="rounded-md bg-primary/10 p-1.5">
                    <ToolIcon name={tool.icon} className="h-4 w-4 text-primary" />
                  </div>
                  <CardTitle className="text-sm">{tool.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0">
                <CardDescription className="text-[11px]">{tool.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
