<template>
  <div class="radar-chart">
    <svg
      :viewBox="viewBox"
      role="img"
      :aria-label="`Radardiagram van de scores per toepassingsgebied`"
      class="radar-chart__svg"
    >
      <!-- raster rings -->
      <polygon
        v-for="ring in rings"
        :key="ring"
        :points="ringPoints(ring)"
        class="radar-chart__ring"
      />
      <!-- spokes -->
      <line
        v-for="axis in axes"
        :key="`line-${axis.label}`"
        :x1="center"
        :y1="center"
        :x2="axis.x"
        :y2="axis.y"
        class="radar-chart__axis"
      />

      <!-- score shape -->
      <polygon :points="dataPoints" class="radar-chart__score" />
      <polygon :points="dataPoints" class="radar-chart__score-outline" />

      <!-- labels -->
      <g v-for="axis in axes" :key="`label-${axis.label}`">
        <text
          :x="axis.labelX"
          :y="axis.labelY"
          :text-anchor="axis.anchor"
          class="radar-chart__label"
        >
          {{ axis.label }}
        </text>
        <text
          :x="axis.labelX"
          :y="axis.labelY + 14"
          :text-anchor="axis.anchor"
          class="radar-chart__value"
        >
          {{ formatValue(axis.value) }}
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import type { PrincipleScore } from '~/types/eci'

const props = defineProps<{
  scores: PrincipleScore[]
}>()

const size = 560
const center = size / 2
const radius = 210
const labelRadius = radius + 44
const rings = [0.25, 0.5, 0.75, 1]

/**
 * Labels worden buiten de plot geplaatst (rondom het midden) en hun tekst
 * kan buiten het canvas vallen. Geef daarom rondom gelijke marge zodat
 * de breedste labels (zoals "Evolueerbaarheid") nooit afgeknipt worden.
 */
const labelPadding = 120
const viewBox = `-${labelPadding} -${labelPadding} ${size + 2 * labelPadding} ${size + 2 * labelPadding}`

interface Axis {
  label: string
  value: number
  x: number
  y: number
  labelX: number
  labelY: number
  anchor: string
}

const axes = computed<Axis[]>(() =>
  props.scores.map((score, index) => {
    // Start at top (12 o'clock), clockwise
    const angle = (Math.PI * 2 * index) / props.scores.length - Math.PI / 2
    const value = Math.min(100, score.relativeScore * 100)
    const x = center + radius * Math.cos(angle)
    const y = center + radius * Math.sin(angle)
    return {
      label: shortLabel(score.principle.title),
      value,
      x,
      y,
      labelX: center + labelRadius * Math.cos(angle),
      labelY: center + labelRadius * Math.sin(angle),
      anchor: anchorFor(angle),
    }
  }),
)

const dataPoints = computed(() =>
  axes.value
    .map((axis) => {
      const ratio = Math.min(1, Math.max(0, axis.value / 100))
      const x = center + radius * ratio * Math.cos(angleFor(axis))
      const y = center + radius * ratio * Math.sin(angleFor(axis))
      return `${x},${y}`
    })
    .join(' '),
)

const angleFor = (axis: Axis): number => {
  const index = axes.value.indexOf(axis)
  return (Math.PI * 2 * index) / axes.value.length - Math.PI / 2
}

const ringPoints = (ratio: number): string =>
  axes.value
    .map((axis) => {
      const x = center + radius * ratio * Math.cos(angleFor(axis))
      const y = center + radius * ratio * Math.sin(angleFor(axis))
      return `${x},${y}`
    })
    .join(' ')

const shortLabel = (title: string): string => {
  const names: Record<string, string> = {
    'Stabiele unieke uitwisselbare identificatoren': 'Identificatoren',
    'Expliciete betekenis': 'Betekenis',
    'Eenduidigheid': 'Eenduidigheid',
    'Toepassen van standaarden': 'Standaarden',
    'Brede toepasbaarheid': 'Toepasbaarheid',
    'Evolueerbaarheid': 'Evolueerbaarheid',
    'Consistentie': 'Consistentie',
  }
  // Wrap long labels on two lines
  const short = names[title] ?? title
  return short.length > 16 ? short.replace(/ /, '\n') : short
}

const anchorFor = (angle: number): string => {
  const normalized = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
  if (normalized > Math.PI / 2 + 0.2 && normalized < (Math.PI * 3) / 2 - 0.2) {
    return 'end'
  }
  if (normalized > Math.PI / 2 - 0.2 && normalized < Math.PI / 2 + 0.2) {
    return 'end'
  }
  if (normalized > (Math.PI * 3) / 2 - 0.2 && normalized < (Math.PI * 3) / 2 + 0.2) {
    return 'start'
  }
  return 'middle'
}

const formatValue = (value: number): string =>
  `${value.toLocaleString('nl-BE', { maximumFractionDigits: 1 })}%`
</script>

<style scoped lang="scss">
.radar-chart {
  width: 100%;
  max-width: 56rem;
  margin: 0 auto;

  &__svg {
    width: 100%;
    height: auto;
  }

  &__ring {
    fill: none;
    stroke: currentColor;
    stroke-opacity: 0.2;
    stroke-width: 1;
  }

  &__axis {
    stroke: currentColor;
    stroke-opacity: 0.35;
    stroke-width: 1;
  }

  &__score {
    fill: var(--vl-theme-primary-color, #ffe615);
    fill-opacity: 0.5;
  }

  &__score-outline {
    fill: none;
    stroke: var(--vl-theme-primary-color, #ffe615);
    stroke-width: 2.5;
  }

  &__label {
    fill: currentColor;
    font-size: 1.8rem;
    font-weight: 600;
  }

  &__value {
    fill: currentColor;
    font-size: 1.4rem;
    font-weight: 300;
  }
}
</style>
