export type SourceType = 'pdf' | 'web' | 'text' | 'video' | 'audio'

export interface Source {
  id: string
  name: string
  type: SourceType
  size: number
  addedAt: Date
  summary: string
}

export function getSourceTypeFromFile(file: File): SourceType {
  const ext = file.name.split('.').pop()?.toLowerCase()
  const mime = file.type.toLowerCase()

  if (mime.startsWith('video/') || ['mp4', 'mov', 'avi', 'mkv', 'webm'].includes(ext ?? '')) {
    return 'video'
  }
  if (mime.startsWith('audio/') || ['mp3', 'wav', 'ogg', 'flac', 'm4a'].includes(ext ?? '')) {
    return 'audio'
  }
  if (mime === 'application/pdf' || ext === 'pdf') {
    return 'pdf'
  }
  if (['html', 'htm'].includes(ext ?? '') || mime.includes('html')) {
    return 'web'
  }
  return 'text'
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
