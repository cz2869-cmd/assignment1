import { SpeciesBloom, SpeciesFoliage, SpeciesStem } from '@/lib/plant-visuals'
import { speciesForCafeName } from '@/lib/plant-species'
import { growthStage } from '@/lib/visits'

const PALETTES = [
  { pot: '#b08968', rim: '#9c6644', leafA: '#3f6f4e', leafB: '#6ea07a', bud: '#e8a0bf' },
  { pot: '#c4785a', rim: '#a45c42', leafA: '#4a7c59', leafB: '#5e8f6b', bud: '#e8a0bf' },
  { pot: '#d9a066', rim: '#b7791f', leafA: '#3f6f4e', leafB: '#4a7c59', bud: '#f2cc8f' },
  { pot: '#8b5e3c', rim: '#6b4423', leafA: '#4a7c59', leafB: '#6ea07a', bud: '#e07a5f' },
]

const SPECIES_BUD: Record<string, string> = {
  coffee: '#c97b4a',
  tulip: '#e8a0bf',
  succulent: '#8eae7a',
  hyacinth: '#9b5de5',
  fern: '#6ea07a',
  sunflower: '#f4d35e',
  lavender: '#7b6cf6',
  rose: '#e07a8f',
  cactus: '#f4a261',
  hibiscus: '#e63946',
}

const SPECIES_LEAF: Partial<Record<string, { a: string; b: string }>> = {
  fern: { a: '#2d6a4f', b: '#40916c' },
  succulent: { a: '#52796f', b: '#84a98c' },
  cactus: { a: '#386641', b: '#6a994e' },
  lavender: { a: '#3f6f4e', b: '#588157' },
}

export function PlantPot({
  cafeName,
  visits = 0,
  size = 'md',
}: {
  cafeName: string
  visits?: number
  size?: 'sm' | 'md' | 'lg'
}) {
  const species = speciesForCafeName(cafeName)
  const paletteIndex =
    [...cafeName].reduce((sum, char) => sum + char.charCodeAt(0), 0) % PALETTES.length
  const leafOverride = SPECIES_LEAF[species]
  const palette = {
    ...PALETTES[paletteIndex],
    bud: SPECIES_BUD[species] ?? PALETTES[paletteIndex].bud,
    ...(leafOverride
      ? { leafA: leafOverride.a, leafB: leafOverride.b }
      : {}),
  }
  const stage = growthStage(visits)
  const potTop = 36 + stage * 18
  const viewHeight = potTop + 38
  const stemTop = Math.max(14, 28 - stage * 2)
  const leafCount = stage === 0 ? 1 : Math.min(6, stage + 1)
  const width = size === 'sm' ? 80 : size === 'lg' ? 112 : 96

  const visualCtx = {
    species,
    stage,
    potTop,
    stemTop,
    leafCount,
    palette,
  }

  const label =
    visits === 0
      ? 'A small sprout waiting for your first visit'
      : `Stage ${stage} of 5 · ${visits} visit${visits === 1 ? '' : 's'} logged`

  return (
    <div className="plantFrame" role="img" aria-label={label}>
      <svg className="plant" viewBox={`0 0 90 ${viewHeight}`} width={width} aria-hidden="true">
        <ellipse
          cx="45"
          cy={viewHeight - 8}
          rx="20"
          ry="6"
          fill="#c4a484"
          opacity="0.35"
        />
        <path d={`M24 ${potTop}h42l-6 26H30z`} fill={palette.pot} />
        <path d={`M24 ${potTop}h42v5H24z`} fill={palette.rim} />
        <SpeciesStem ctx={visualCtx} />
        <SpeciesFoliage ctx={visualCtx} />
        <SpeciesBloom ctx={visualCtx} />
      </svg>
    </div>
  )
}