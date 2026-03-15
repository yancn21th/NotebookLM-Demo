import { useRef, useState } from 'react'
import {
  FileText,
  Globe,
  Headphones,
  Plus,
  Search,
  Video,
  File,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Source, SourceType } from '@/types/source'
import { formatFileSize } from '@/types/source'

interface SourcePanelProps {
  sources: Source[]
  onAddSource: (file: File) => void
  searchQuery: string
  onSearch: (query: string) => void
}

function SourceIcon({ type }: { type: SourceType }) {
  const cls = 'h-4 w-4 flex-shrink-0'
  switch (type) {
    case 'pdf':
      return <FileText className={cls + ' text-red-500'} />
    case 'web':
      return <Globe className={cls + ' text-blue-500'} />
    case 'audio':
      return <Headphones className={cls + ' text-purple-500'} />
    case 'video':
      return <Video className={cls + ' text-orange-500'} />
    case 'text':
    default:
      return <File className={cls + ' text-gray-500'} />
  }
}

export function SourcePanel({ sources, onAddSource, searchQuery, onSearch }: SourcePanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [localQuery, setLocalQuery] = useState(searchQuery)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const filteredSources = sources.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files) return
    Array.from(files).forEach((file) => onAddSource(file))
    e.target.value = ''
  }

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value
    setLocalQuery(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      onSearch(val)
    }, 300)
  }

  return (
    <div className="flex h-full flex-col border-r bg-background">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="font-semibold text-sm text-foreground">来源</h2>
        <Button
          size="sm"
          variant="outline"
          className="h-8 gap-1 text-xs"
          onClick={() => fileInputRef.current?.click()}
        >
          <Plus className="h-3.5 w-3.5" />
          添加来源
        </Button>
      </div>

      {/* Search */}
      <div className="p-3 border-b">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="搜索来源..."
            className="pl-8 h-8 text-xs"
            value={localQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Source list */}
      <ScrollArea className="flex-1">
        {sources.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="rounded-full bg-muted p-3">
              <FileText className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">暂无来源</p>
              <p className="text-xs text-muted-foreground mt-1">
                点击"添加来源"上传文件
              </p>
            </div>
          </div>
        ) : filteredSources.length === 0 ? (
          /* No search results */
          <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
            <Search className="h-6 w-6 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">未找到匹配的来源</p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {filteredSources.map((source) => (
              <div
                key={source.id}
                className="flex items-start gap-2.5 rounded-md p-2.5 hover:bg-muted/50 transition-colors cursor-default"
              >
                <SourceIcon type={source.type} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{source.name}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {formatFileSize(source.size)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Count */}
      {sources.length > 0 && (
        <div className="border-t p-3">
          <p className="text-[11px] text-muted-foreground text-center">
            {sources.length} 个来源
          </p>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        accept=".pdf,.txt,.md,.html,.mp3,.mp4,.wav,.ogg"
        onChange={handleFileChange}
      />
    </div>
  )
}

