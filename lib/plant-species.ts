export type PlantSpecies =
  | 'coffee'
  | 'tulip'
  | 'succulent'
  | 'hyacinth'
  | 'fern'
  | 'sunflower'
  | 'lavender'
  | 'rose'
  | 'cactus'
  | 'hibiscus'

const BY_CAFE: Record<string, PlantSpecies> = {
  'joes coffee': 'coffee',
  'blue bottle': 'tulip',
  maki: 'succulent',
  'blue java cafe': 'hyacinth',
  'kuro kuma': 'fern',
  'dear mama': 'sunflower',
  'sipsteria morningside': 'lavender',
  'the hungarian pastry shop': 'rose',
  'cafe east': 'cactus',
  'qahwah house': 'hibiscus',
}

export const SPECIES_LABELS: Record<PlantSpecies, string> = {
  coffee: 'Coffee sprig',
  tulip: 'Tulip',
  succulent: 'Succulent',
  hyacinth: 'Hyacinth',
  fern: 'Fern',
  sunflower: 'Sunflower',
  lavender: 'Lavender',
  rose: 'Rose',
  cactus: 'Cactus',
  hibiscus: 'Hibiscus',
}

export function speciesForCafeName(name: string): PlantSpecies {
  return BY_CAFE[name.trim().toLowerCase()] ?? 'succulent'
}