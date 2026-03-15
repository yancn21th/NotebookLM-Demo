import type { Source } from '@/types/source'
import { getSourceTypeFromFile } from '@/types/source'

export function createSourceFromFile(file: File): Omit<Source, 'id'> {
  return {
    name: file.name,
    type: getSourceTypeFromFile(file),
    size: file.size,
    addedAt: new Date(),
    summary: `已添加文件：${file.name}`,
  }
}
