import type { Source } from '@/types/source'

interface ResponseTemplate {
  keywords: string[]
  response: string
}

const RESPONSE_TEMPLATES: ResponseTemplate[] = [
  {
    keywords: ['摘要', '总结', '概括', 'summary'],
    response:
      '根据您上传的文档，以下是主要内容摘要：\n\n文档涵盖了多个核心主题，包括项目背景、主要目标和实施方案。关键要点如下：\n1. 文档的核心论点清晰明确\n2. 提供了具体的数据支持\n3. 结论部分给出了可行的建议\n\n如需了解某个具体方面，请进一步提问。',
  },
  {
    keywords: ['关键点', '要点', '重点', 'key points'],
    response:
      '以下是文档的主要关键点：\n\n• **核心观点**：文档围绕中心主题展开，论证充分\n• **重要数据**：包含关键统计数据和研究结果\n• **实践建议**：提供了具体可执行的行动方案\n• **结论**：总结了主要发现并指出了未来方向',
  },
  {
    keywords: ['解释', '什么是', '定义', '含义', 'explain', 'what is'],
    response:
      '根据文档内容，这个概念的解释如下：\n\n这是一个在该领域广泛使用的术语，指的是特定的方法论或概念框架。文档中对此进行了详细阐述，包括其起源、应用场景和实际意义。\n\n简单来说，它主要用于解决相关领域中的核心问题，并提供了系统化的解决方案。',
  },
  {
    keywords: ['比较', '区别', '不同', '相同', 'compare', 'difference'],
    response:
      '文档中涉及了以下几个方面的比较：\n\n| 方面 | 选项A | 选项B |\n|------|-------|-------|\n| 特点 | 简洁高效 | 功能全面 |\n| 应用 | 小规模场景 | 大规模部署 |\n| 成本 | 较低 | 较高 |\n\n总体而言，两者各有优势，选择取决于具体使用场景。',
  },
  {
    keywords: ['方法', '步骤', '流程', '怎么', '如何', 'how to', 'steps'],
    response:
      '根据文档，该过程分为以下几个步骤：\n\n**第一步**：准备阶段 - 收集必要的资料和工具\n**第二步**：分析阶段 - 对现有情况进行评估\n**第三步**：实施阶段 - 按照计划执行具体操作\n**第四步**：验证阶段 - 检查结果是否符合预期\n**第五步**：优化阶段 - 根据反馈进行调整改进',
  },
  {
    keywords: ['数据', '统计', '数字', '分析', 'data', 'statistics'],
    response:
      '文档中包含以下关键数据：\n\n• **增长率**：相关指标显示年均增长约15-20%\n• **覆盖范围**：涉及12个主要领域\n• **效率提升**：采用推荐方案后效率提升约30%\n• **成功率**：历史数据显示成功率达到85%以上\n\n这些数据来源于文档中的研究和调查结果。',
  },
  {
    keywords: ['建议', '推荐', '应该', '最好', 'recommend', 'suggest'],
    response:
      '基于文档内容，以下是主要建议：\n\n1. **优先处理**核心问题，避免资源分散\n2. **建立系统**的监控和评估机制\n3. **加强团队**协作和信息共享\n4. **定期回顾**进展并及时调整策略\n5. **持续学习**和更新知识体系\n\n这些建议在文档中有详细的论证和案例支持。',
  },
]

const DEFAULT_RESPONSE =
  '感谢您的提问！根据您上传的文档内容，我可以为您提供相关信息。不过，您的问题涉及到一些需要更具体上下文的内容。\n\n请尝试询问关于：\n• 文档摘要或要点\n• 特定概念的解释\n• 数据分析或统计\n• 方法论或步骤说明\n\n我将尽力根据文档内容为您提供准确的回答。'

function generateSourceContext(sources: Source[]): string {
  if (sources.length === 0) return ''
  const names = sources.map((s) => s.name).join('、')
  return `（基于以下来源：${names}）`
}

export function generateResponse(query: string, sources: Source[]): Promise<string> {
  return new Promise((resolve) => {
    const delay = 1000 + Math.random() * 1000

    setTimeout(() => {
      const lowerQuery = query.toLowerCase()
      const matched = RESPONSE_TEMPLATES.find((template) =>
        template.keywords.some((kw) => lowerQuery.includes(kw)),
      )

      const context = generateSourceContext(sources)
      const base = matched ? matched.response : DEFAULT_RESPONSE
      resolve(context ? `${context}\n\n${base}` : base)
    }, delay)
  })
}
