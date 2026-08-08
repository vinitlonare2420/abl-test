import type { Crop, Market } from '../types/market'

export const crops: Crop[] = [
  { id: 'tomato', name: 'Tomato', unit: 'quintal' },
  { id: 'onion', name: 'Onion', unit: 'quintal' },
  { id: 'soybean', name: 'Soybean', unit: 'quintal' },
  { id: 'cotton', name: 'Cotton', unit: 'quintal' },
]

export const markets: Market[] = [
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', distanceKm: null },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', distanceKm: 720 },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', distanceKm: 650 },
  { id: 'mumbai', name: 'Mumbai (Vashi)', state: 'Maharashtra', distanceKm: 820 },
  { id: 'amravati', name: 'Amravati', state: 'Maharashtra', distanceKm: 155 },
]

export const defaultCropId = 'tomato'
export const defaultMarketId = 'nagpur'
