import type { TileSize } from '../types/gallery'

export const QUOTE_SLOT = { column: 5, row: 4, size: 'md' as const }

export const TILE_SPANS: Record<TileSize, number> = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  hero: 6,
}

export function spanForSize(size: TileSize): number {
  return TILE_SPANS[size]
}

export function tileStyle(column: number, row: number, size: TileSize) {
  const span = spanForSize(size)
  return {
    gridColumn: `${column} / span ${span}`,
    gridRow: `${row} / span ${span}`,
  }
}

export function isSquare(width: number, height: number): boolean {
  return width === height
}
