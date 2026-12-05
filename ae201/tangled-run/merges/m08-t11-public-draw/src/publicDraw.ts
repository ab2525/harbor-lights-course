import { drawAll } from './draw.ts'

export function publicDrawText(): string {
  return Object.entries(drawAll())
    .map(([race, lanes]) => [race, ...lanes.map((l) => `  lane ${l.lane}: ${l.crew}`)].join('\n'))
    .join('\n')
}
