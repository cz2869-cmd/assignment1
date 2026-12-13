'use client'

import { PlantPot } from '@/app/components/plant-pot'
import { SPECIES_LABELS, speciesForCafeName } from '@/lib/plant-species'
import { growthStage } from '@/lib/visits'
import { useState } from 'react'

export type GardenPlant = {
  cafeId: number
  cafeName: string
  label: string
  visits: number
}

export default function GardenRow({ plants }: { plants: GardenPlant[] }) {
  const [activeId, setActiveId] = useState<number | null>(null)

  if (plants.length === 0) {
    return (
      <div className="gardenEmpty">
        <p>No cafes in the database yet.</p>
        <a className="primaryButton gardenCta" href="/">
          Browse cafes
        </a>
      </div>
    )
  }

  return (
    <div className="gardenRow" aria-label="Your cafe plants">
      {plants.map((plant) => {
        const species = speciesForCafeName(plant.cafeName)
        const stage = growthStage(plant.visits)
        const active = activeId === plant.cafeId
        return (
          <div
            key={plant.cafeId}
            className={`gardenPlant${active ? ' gardenPlantActive' : ''}`}
            onMouseEnter={() => setActiveId(plant.cafeId)}
            onMouseLeave={() => setActiveId(null)}
            onFocus={() => setActiveId(plant.cafeId)}
            onBlur={() => setActiveId(null)}
            tabIndex={0}
          >
            <PlantPot cafeName={plant.cafeName} visits={plant.visits} size="lg" />
            <p className="gardenTooltip" role="tooltip">
              <strong>{plant.label}</strong>
              <span>
                {SPECIES_LABELS[species]} · stage {stage}/5 · {plant.visits} visit
                {plant.visits === 1 ? '' : 's'}
              </span>
            </p>
          </div>
        )
      })}
    </div>
  )
}