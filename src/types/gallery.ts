export type TileSize = 'xs' | 'sm' | 'md' | 'lg' | 'hero'

export const TILE_SIZE_PX: Record<TileSize, number> = {
  xs: 80,
  sm: 160,
  md: 240,
  lg: 320,
  hero: 480,
}

export const TILE_SPAN: Record<TileSize, number> = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  hero: 6,
}

export type PhotoTone = 'sky' | 'sage' | 'ochre' | 'harbour' | 'stone'

export interface PhotoTile {
  id: string
  size: TileSize
  tone: PhotoTone
  column: number
  row: number
  alt: string
  caption?: string
  imageUrl?: string
  isLocal?: boolean
  featuredUntil?: number
}

export interface CommunityMember {
  id: string
  name: string
  initials: string
  tone: PhotoTone
}

export interface GalleryRepository {
  listPhotos(): Promise<PhotoTile[]>
  listMembers(): Promise<CommunityMember[]>
}
