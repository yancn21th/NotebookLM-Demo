import { useCallback, useEffect, useState } from 'react'
import { useMachine } from '@xstate/react'
import { BookOpen } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SourcePanel } from '@/components/SourcePanel'
import { ChatPanel } from '@/components/ChatPanel'
import { StudioPanel } from '@/components/StudioPanel'
import { appMachine } from '@/lib/state-machine'
import { storage } from '@/lib/storage'
import { generateResponse } from '@/lib/response-engine'
import { createSourceFromFile } from '@/lib/source-utils'
import { STUDIO_TOOLS } from '@/types/studio'
import type { Source } from '@/types/source'
import type { Message } from '@/types/message'
import type { StudioTool } from '@/types/studio'

export default function App() {
  const [appState, send] = useMachine(appMachine)

  const [sources, setSources] = useState<Source[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [activeView, setActiveView] = useState<'chat' | 'studio'>('chat')
  const [studioTools, setStudioTools] = useState<StudioTool[]>(STUDIO_TOOLS)
  const [activeToolId, setActiveToolId] = useState<string | null>(null)
  const [generatedContent, setGeneratedContent] = useState<string | null>(null)

  // T043: Load from localStorage on init
  useEffect(() => {
    const savedSources = storage.getSources()
    const savedMessages = storage.getMessages()
    const savedSettings = storage.getSettings()

    setSources(savedSources)
    setMessages(savedMessages)
    setActiveView(savedSettings.lastActiveView)

    if (savedSources.length > 0) {
      send({ type: 'ADD_SOURCE' })
    }
  }, [send])

  // T018/T027: Persist sources and messages on change
  useEffect(() => {
    storage.setSources(sources)
  }, [sources])

  useEffect(() => {
    storage.setMessages(messages)
  }, [messages])

  useEffect(() => {
    storage.setSettings({ lastActiveView: activeView })
  }, [activeView])

  // T020: ADD_SOURCE - connect XState
  const handleAddSource = useCallback(
    (file: File) => {
      const newSource: Source = {
        id: crypto.randomUUID(),
        ...createSourceFromFile(file),
      }
      setSources((prev) => [...prev, newSource])
      send({ type: 'ADD_SOURCE' })
    },
    [send],
  )

  // T028: SEND_MESSAGE - connect XState + T024: response-engine
  const handleSendMessage = useCallback(
    async (content: string) => {
      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content,
        timestamp: new Date(),
        sourceRefs: sources.map((s) => s.id),
      }

      setMessages((prev) => [...prev, userMsg])
      setIsLoading(true)
      send({ type: 'SEND_MESSAGE' })

      const responseText = await generateResponse(content, sources)

      const aiMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
        sourceRefs: sources.map((s) => s.id),
      }

      setMessages((prev) => [...prev, aiMsg])
      setIsLoading(false)
      send({ type: 'RECEIVE_RESPONSE' })
    },
    [sources, send],
  )

  // T035: Studio tool generation - connect XState
  const handleSelectTool = useCallback(
    (toolId: string) => {
      setActiveToolId(toolId)
      setGeneratedContent(null)
      send({ type: 'START_GENERATION' })

      const delay = 2000 + Math.random() * 1000
      setTimeout(() => {
        setGeneratedContent(`已为工具 ${toolId} 生成内容`)
        setStudioTools((prev) =>
          prev.map((t) => (t.id === toolId ? { ...t, status: 'completed' } : t)),
        )
        send({ type: 'COMPLETE_GENERATION' })
      }, delay)
    },
    [send],
  )

  const handleStudioBack = useCallback(() => {
    setActiveToolId(null)
    setGeneratedContent(null)
    setStudioTools(STUDIO_TOOLS)
  }, [])

  function handleTabChange(value: string) {
    const view = value as 'chat' | 'studio'
    setActiveView(view)
    if (view === 'studio') {
      send({ type: 'SWITCH_TO_STUDIO' })
    } else {
      send({ type: 'SWITCH_TO_CHAT' })
    }
  }

  const isDisabled = appState.value === 'empty'

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Top bar */}
      <header className="flex h-14 items-center gap-3 border-b px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-sm">NotebookLM</span>
        </div>
        <span className="text-xs text-muted-foreground hidden sm:block">智能文档助手</span>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel - Sources (hidden on mobile) */}
        <aside className="hidden md:flex w-64 lg:w-72 flex-shrink-0 flex-col overflow-hidden">
          <SourcePanel
            sources={sources}
            onAddSource={handleAddSource}
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
          />
        </aside>

        {/* Right panel - Chat / Studio */}
        <main className="flex flex-1 flex-col overflow-hidden">
          <Tabs
            value={activeView}
            onValueChange={handleTabChange}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between border-b px-4 py-2">
              <TabsList className="h-8">
                <TabsTrigger value="chat" className="text-xs px-3 py-1 h-6">
                  对话
                </TabsTrigger>
                <TabsTrigger
                  value="studio"
                  disabled={isDisabled}
                  className="text-xs px-3 py-1 h-6"
                >
                  Studio
                </TabsTrigger>
              </TabsList>

              {/* Mobile: Source count indicator */}
              <div className="md:hidden text-xs text-muted-foreground">
                {sources.length > 0 ? `${sources.length} 个来源` : '未添加来源'}
              </div>
            </div>

            <TabsContent value="chat" className="flex-1 overflow-hidden mt-0 data-[state=active]:flex data-[state=active]:flex-col">
              <ChatPanel
                messages={messages}
                isLoading={isLoading}
                disabled={isDisabled}
                onSendMessage={handleSendMessage}
              />
            </TabsContent>

            <TabsContent value="studio" className="flex-1 overflow-hidden mt-0 data-[state=active]:flex data-[state=active]:flex-col">
              <StudioPanel
                tools={studioTools}
                activeToolId={activeToolId}
                generatedContent={generatedContent}
                onSelectTool={handleSelectTool}
                onBack={handleStudioBack}
              />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
