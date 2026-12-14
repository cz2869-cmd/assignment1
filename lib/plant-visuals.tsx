import type { PlantSpecies } from '@/lib/plant-species'

export type PlantPalette = {
  pot: string
  rim: string
  leafA: string
  leafB: string
  bud: string
}

type VisualCtx = {
  species: PlantSpecies
  stage: number
  potTop: number
  stemTop: number
  leafCount: number
  palette: PlantPalette
}

function ovalLeaf(
  key: number,
  x: number,
  y: number,
  side: number,
  reach: number,
  lift: number,
  fill: string
) {
  const tipX = x + side * reach
  const tipY = y - lift
  return (
    <path
      key={key}
      d={`M${x} ${y} C${x + side * 8} ${y - 4} ${tipX} ${tipY + 6} ${tipX} ${tipY} C${tipX - side * 6} ${tipY + 10} ${x + side * 4} ${y + 2} ${x} ${y}z`}
      fill={fill}
    />
  )
}

function fernFrond(key: number, x: number, y: number, side: number, palette: PlantPalette) {
  const tipX = x + side * 18
  const tipY = y - 22
  return (
    <g key={key}>
      <path
        d={`M${x} ${y} Q${x + side * 10} ${y - 12} ${tipX} ${tipY}`}
        stroke={palette.leafA}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {[0.25, 0.45, 0.65, 0.85].map((t, i) => {
        const px = x + (tipX - x) * t
        const py = y + (tipY - y) * t
        const s = i % 2 === 0 ? side : -side
        return (
          <ellipse
            key={i}
            cx={px + s * 5}
            cy={py}
            rx="4"
            ry="7"
            fill={i % 2 === 0 ? palette.leafA : palette.leafB}
            transform={`rotate(${s * 35} ${px} ${py})`}
          />
        )
      })}
    </g>
  )
}

export function SpeciesFoliage({ ctx }: { ctx: VisualCtx }) {
  const { species, stage, potTop, stemTop, leafCount, palette } = ctx
  const cx = 45

  if (species === 'succulent') {
    const spread = stage === 0 ? 1 : Math.min(7, leafCount + 2)
    return (
      <g>
        {Array.from({ length: spread }, (_, i) => {
          const angle = (i / spread) * Math.PI * 2 - Math.PI / 2
          const rx = 8 + (stage >= 3 ? 2 : 0)
          const ry = 12 + stage * 1.5
          const ox = cx + Math.cos(angle) * (6 + stage * 1.2)
          const oy = potTop - 4 + Math.sin(angle) * 3
          return (
            <ellipse
              key={i}
              cx={ox}
              cy={oy}
              rx={rx}
              ry={ry}
              fill={i % 2 === 0 ? palette.leafA : palette.leafB}
              transform={`rotate(${(angle * 180) / Math.PI + 90} ${ox} ${oy})`}
              opacity="0.95"
            />
          )
        })}
        {stage >= 2 ? (
          <path
            d={`M${cx} ${potTop - 6} C${cx - 2} ${stemTop + 20} ${cx + 2} ${stemTop + 8} ${cx} ${stemTop}`}
            stroke={palette.leafA}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        ) : null}
      </g>
    )
  }

  if (species === 'cactus') {
    const h = 14 + stage * 10
    return (
      <g>
        <ellipse cx={cx} cy={potTop - h / 2 + 2} rx="12" ry={h / 2} fill={palette.leafA} />
        {stage >= 2 ? (
          <ellipse
            cx={cx + 14}
            cy={potTop - h + 8}
            rx="7"
            ry="12"
            fill={palette.leafB}
            transform={`rotate(18 ${cx + 14} ${potTop - h + 8})`}
          />
        ) : null}
        {stage >= 3
          ? [0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1={cx - 8 + i * 4}
                y1={potTop - 4}
                x2={cx - 8 + i * 4}
                y2={potTop - 12}
                stroke="#f6efe4"
                strokeWidth="1"
                opacity="0.7"
              />
            ))
          : null}
      </g>
    )
  }

  if (species === 'fern') {
    return (
      <g>
        <path
          d={`M${cx} ${potTop} C${cx - 2} ${potTop - 20} ${cx + 2} ${stemTop + 12} ${cx} ${stemTop}`}
          stroke={palette.leafA}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {Array.from({ length: leafCount }, (_, index) => {
          const side = index % 2 === 0 ? -1 : 1
          const y = potTop - 10 - index * (14 + Math.min(stage, 4))
          return fernFrond(index, cx, y, side, palette)
        })}
      </g>
    )
  }

  if (species === 'lavender' || species === 'hyacinth') {
    const leaves = Array.from({ length: leafCount }, (_, index) => {
      const side = index % 2 === 0 ? -1 : 1
      const y = potTop - 8 - index * 14
      const reach = 8
      const lift = 20
      return (
        <path
          key={index}
          d={`M${cx} ${y} C${cx + side * 4} ${y - 8} ${cx + side * reach} ${y - lift} ${cx + side * reach} ${y - lift - 4} C${cx + side * 2} ${y - lift + 8} ${cx} ${y} ${cx} ${y}z`}
          fill={index % 2 === 0 ? palette.leafA : palette.leafB}
        />
      )
    })
    return <g>{leaves}</g>
  }

  return (
    <g>
      {Array.from({ length: leafCount }, (_, index) => {
        const side = index % 2 === 0 ? -1 : 1
        const spread = stage === 0 ? 10 : 16 + Math.min(stage, 5) * 2
        const y = potTop - 8 - index * spread
        const reach = 12 + Math.min(index, 4) * 2
        const lift = 14 + Math.min(index, 3) * 2
        const fill = index % 2 === 0 ? palette.leafA : palette.leafB
        return ovalLeaf(index, cx, y, side, reach, lift, fill)
      })}
    </g>
  )
}

export function SpeciesStem({ ctx }: { ctx: VisualCtx }) {
  const { species, stage, potTop, stemTop, palette } = ctx
  if (species === 'succulent' || species === 'cactus') {
    return null
  }
  if (species === 'fern') {
    return null
  }
  return (
    <path
      d={`M45 ${potTop} C40 ${potTop - (potTop - stemTop) / 2} 50 ${stemTop + 16} 45 ${stemTop}`}
      stroke={palette.leafA}
      strokeWidth={stage === 0 ? 2 : 3.5}
      fill="none"
      strokeLinecap="round"
    />
  )
}

export function SpeciesBloom({ ctx }: { ctx: VisualCtx }) {
  const { species, stage, stemTop, palette } = ctx
  const cx = 45

  if (stage < 4) {
    if (stage === 0) {
      return null
    }
    const budY =
      species === 'cactus' ? potTopForCactus(ctx) : species === 'succulent' ? stemTop - 2 : stemTop + 1
    return <ellipse cx={cx} cy={budY} rx="3" ry="5" fill={palette.leafB} />
  }

  if (stage === 4) {
    switch (species) {
      case 'sunflower':
        return (
          <g>
            <circle cx={cx} cy={stemTop - 4} r="5" fill="#6b4423" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={cx}
                cy={stemTop - 4}
                rx="3"
                ry="7"
                fill={palette.bud}
                transform={`rotate(${deg} ${cx} ${stemTop - 4})`}
              />
            ))}
          </g>
        )
      case 'tulip':
        return (
          <path
            d={`M${cx - 6} ${stemTop + 2} C${cx - 8} ${stemTop - 14} ${cx} ${stemTop - 18} ${cx} ${stemTop - 6} C${cx} ${stemTop - 18} ${cx + 8} ${stemTop - 14} ${cx + 6} ${stemTop + 2}z`}
            fill={palette.bud}
          />
        )
      case 'cactus':
        return (
          <circle cx={cx} cy={potTopForCactus(ctx) - 2} r="4.5" fill={palette.bud} />
        )
      case 'succulent':
        return <circle cx={cx} cy={stemTop - 4} r="4.5" fill={palette.bud} />
      default:
        return (
          <g>
            <circle cx={cx} cy={stemTop - 2} r="5.5" fill={palette.bud} />
            <circle cx={cx} cy={stemTop - 2} r="2" fill="#fff6ea" />
          </g>
        )
    }
  }

  const flowerY = potTopForCactus(ctx)

  switch (species) {
    case 'sunflower': {
      const fy = stemTop - 10
      return (
        <g>
          <circle cx={cx} cy={fy} r="8" fill="#6b4423" />
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={fy}
              rx="4.5"
              ry="11"
              fill={palette.bud}
              opacity="0.95"
              transform={`rotate(${i * 30} ${cx} ${fy})`}
            />
          ))}
        </g>
      )
    }
    case 'lavender': {
      const base = stemTop - 22
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={base + i * 4}
              rx="5"
              ry="3"
              fill={palette.bud}
              opacity={0.85 + i * 0.02}
            />
          ))}
        </g>
      )
    }
    case 'hyacinth': {
      const base = stemTop - 4
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const side = i % 2 === 0 ? -1 : 1
            return (
              <ellipse
                key={i}
                cx={cx + side * 4}
                cy={base - i * 5}
                rx="4"
                ry="6"
                fill={palette.bud}
                transform={`rotate(${side * 15} ${cx + side * 4} ${base - i * 5})`}
              />
            )
          })}
        </g>
      )
    }
    case 'tulip':
      return (
        <path
          d={`M${cx - 9} ${stemTop + 2} C${cx - 12} ${stemTop - 20} ${cx} ${stemTop - 28} ${cx} ${stemTop - 8} C${cx} ${stemTop - 28} ${cx + 12} ${stemTop - 20} ${cx + 9} ${stemTop + 2}z`}
          fill={palette.bud}
        />
      )
    case 'rose':
      return (
        <g>
          <circle cx={cx} cy={stemTop - 6} r="10" fill={palette.bud} opacity="0.45" />
          <circle cx={cx - 2} cy={stemTop - 8} r="7" fill={palette.bud} opacity="0.7" />
          <circle cx={cx + 1} cy={stemTop - 5} r="5" fill={palette.bud} />
          <circle cx={cx} cy={stemTop - 6} r="2.5" fill="#fff6ea" />
        </g>
      )
    case 'hibiscus':
      return (
        <g>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx={cx}
              cy={stemTop - 8}
              rx="7"
              ry="12"
              fill={palette.bud}
              transform={`rotate(${deg} ${cx} ${stemTop - 8})`}
            />
          ))}
          <line x1={cx} y1={stemTop - 18} x2={cx} y2={stemTop + 2} stroke="#e9c46a" strokeWidth="2" />
          <circle cx={cx} cy={stemTop - 20} r="2" fill="#f4d35e" />
        </g>
      )
    case 'coffee':
      return (
        <g>
          {[
            [-6, -4],
            [6, -6],
            [0, -10],
          ].map(([dx, dy], i) => (
            <g key={i}>
              <circle cx={cx + dx} cy={stemTop + dy} r="3" fill="#fff6ea" />
              <circle cx={cx + dx + 2} cy={stemTop + dy + 2} r="2.5" fill={palette.bud} />
            </g>
          ))}
        </g>
      )
    case 'fern':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx={cx}
              cy={stemTop - 8}
              rx="3.5"
              ry="8"
              fill={palette.bud}
              opacity="0.9"
              transform={`rotate(${deg} ${cx} ${stemTop - 8})`}
            />
          ))}
          <circle cx={cx} cy={stemTop - 8} r="3" fill="#fff6ea" />
        </g>
      )
    case 'succulent':
      return (
        <g>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx={cx}
              cy={stemTop - 4}
              rx="3"
              ry="7"
              fill={palette.bud}
              transform={`rotate(${deg} ${cx} ${stemTop - 4})`}
            />
          ))}
        </g>
      )
    case 'cactus':
      return (
        <g>
          <circle cx={cx} cy={flowerY} r="6" fill={palette.bud} />
          {[0, 90, 180, 270].map((deg) => (
            <ellipse
              key={deg}
              cx={cx}
              cy={flowerY}
              rx="3"
              ry="8"
              fill="#fff6ea"
              opacity="0.9"
              transform={`rotate(${deg} ${cx} ${flowerY})`}
            />
          ))}
        </g>
      )
    default:
      return (
        <g>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx={cx}
              cy={stemTop - 6}
              rx="5"
              ry="9"
              fill={palette.bud}
              opacity="0.92"
              transform={`rotate(${deg} ${cx} ${stemTop - 6})`}
            />
          ))}
          <circle cx={cx} cy={stemTop - 6} r="4" fill="#fff6ea" />
        </g>
      )
  }
}

function potTopForCactus(ctx: VisualCtx) {
  const h = 14 + ctx.stage * 10
  return ctx.potTop - h + 2
}