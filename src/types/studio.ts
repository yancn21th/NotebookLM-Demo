export type StudioToolStatus = 'idle' | 'generating' | 'completed'

export interface StudioTool {
  id: string
  name: string
  icon: string
  description: string
  status: StudioToolStatus
}

export const STUDIO_TOOLS: StudioTool[] = [
  {
    id: 'audio-overview',
    name: '音频概述',
    icon: 'Headphones',
    description: '生成文档内容的音频摘要',
    status: 'idle',
  },
  {
    id: 'presentation',
    name: '演示文稿',
    icon: 'Presentation',
    description: '将内容转换为演示幻灯片',
    status: 'idle',
  },
  {
    id: 'summary',
    name: '摘要',
    icon: 'FileText',
    description: '生成文档的简洁摘要',
    status: 'idle',
  },
  {
    id: 'outline',
    name: '提纲',
    icon: 'List',
    description: '提取文档的主要结构和要点',
    status: 'idle',
  },
  {
    id: 'briefing',
    name: '简报',
    icon: 'ClipboardList',
    description: '生成执行简报文档',
    status: 'idle',
  },
  {
    id: 'infographic',
    name: '信息图',
    icon: 'BarChart2',
    description: '将数据可视化为信息图',
    status: 'idle',
  },
  {
    id: 'data-table',
    name: '数据表格',
    icon: 'Table',
    description: '提取并整理文档中的数据',
    status: 'idle',
  },
  {
    id: 'data-chart',
    name: '数据图表',
    icon: 'LineChart',
    description: '生成数据趋势图表',
    status: 'idle',
  },
]
