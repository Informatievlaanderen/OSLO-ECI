<template>
  <div v-if="result">
    <vl-grid mod-stacked>
      <vl-column width="12">
        <vl-title tag-name="h2" tag-style="h3">Score per toepassingsgebied</vl-title>
      </vl-column>

      <vl-column width="6" width-s="12">
        <eci-radar-chart :scores="result.principleScores" />
      </vl-column>

      <vl-column width="6" width-s="12">
        <div
          v-for="score in result.principleScores"
          :key="score.principle.id"
          class="vl-u-spacer--medium"
        >
          <div class="score-bar__header">
            <strong>{{ score.principle.title }}</strong>
            <span>{{ formatScore(score.relativeScore * 100) }}%</span>
          </div>
          <progress
            class="vl-progress"
            :max="100"
            :value="Math.min(100, score.relativeScore * 100)"
          />
          <p class="vl-u-text--small score-bar__meta">
            {{ score.points }}/{{ score.maxPoints }} punten · weegt {{ score.principle.weight }}% mee in het totaal
          </p>
        </div>
      </vl-column>

      <vl-column width="12">
        <vl-title tag-name="h2" tag-style="h3">Gedetailleerd overzicht</vl-title>
        <div class="table-wrapper">
          <vl-data-table mod-zebra>
            <caption class="vl-u-visually-hidden">Score per toepassingsgebied</caption>
            <thead>
              <tr>
                <th scope="col">Toepassingsgebied</th>
                <th scope="col">Gewicht</th>
                <th scope="col">Punten</th>
                <th scope="col">Completie</th>
                <th scope="col">Bijdrage aan totaal</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="score in result.principleScores" :key="score.principle.id">
                <td>{{ score.principle.title }}</td>
                <td>{{ score.principle.weight }}%</td>
                <td>{{ score.points }}/{{ score.maxPoints }}</td>
                <td>{{ formatScore(score.relativeScore * 100) }}%</td>
                <td>{{ formatScore(score.weightedScore) }}%</td>
              </tr>
              <tr>
                <td colspan="2"><strong>Eindscore</strong></td>
                <td colspan="2"><strong>{{ result.answeredQuestions }}/{{ result.totalQuestions }} beantwoord</strong></td>
                <td><strong>{{ formatScore(result.totalScore) }}%</strong></td>
              </tr>
            </tbody>
          </vl-data-table>
        </div>
      </vl-column>

      <vl-column width="12">
        <vl-alert
          :mod-success="result.levelKey === 'VOLLEDIG'"
          :mod-info="result.levelKey === 'UITSTEKEND' || result.levelKey === 'AANBEVOLEN'"
          :mod-warning="result.levelKey === 'BASIS' || result.levelKey === 'ONTOEREIKEND'"
          :mod-error="result.levelKey === 'NIET'"
          :title="`${result.level} — ${formatScore(result.totalScore)}%`"
        >
          <p>{{ result.levelDescription }}</p>
          <p class="vl-u-text--small">
            {{ result.answeredQuestions }} van {{ result.totalQuestions }} vragen beantwoord
          </p>
        </vl-alert>
      </vl-column>

      <vl-column width="12">
        <vl-title tag-name="h2" tag-style="h3">Conformiteitsniveaus</vl-title>
        <p>
          Op basis van het percentage worden de volgende niveaus bepaald:
          <strong>0-30% niet-conform</strong>,
          <strong>30-50% ontoereikend</strong>,
          <strong>50-70% basis</strong>,
          <strong>70-90% aanbevolen</strong>,
          <strong>90-99% uitstekend</strong>,
          <strong>100% volledig conform</strong>.
        </p>
      </vl-column>

      <vl-column width="12" class="report-footer">
        <p class="vl-u-text--small">
          Rapport gegenereerd op {{ generatedAt }} — OSLO Conformiteitsscore v{{ appVersion }}
        </p>
      </vl-column>
    </vl-grid>
  </div>
</template>

<script setup lang="ts">
import type { AssessmentResult } from '~/types/eci'

defineProps<{
  result: AssessmentResult
}>()

const formatScore = (score: number): string =>
  score.toLocaleString('nl-BE', { maximumFractionDigits: 2 })

const generatedAt = new Date().toLocaleDateString('nl-BE', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const { public: { appVersion } } = useRuntimeConfig()
</script>

<style scoped lang="scss">
.score-bar {
  &__header {
    display: flex;
    justify-content: space-between;
    gap: 1.6rem;
  }

  &__meta {
    color: var(--vl-color-text-muted, rgba(0, 0, 0, 0.55));
  }
}

.table-wrapper {
  overflow-x: auto;
}

.report-footer {
  margin-top: 2.4rem;
  padding-top: 1.6rem;
  border-top: 0.1rem solid var(--vl-color-border, #ccc);
  text-align: center;
  color: var(--vl-color-text-muted, rgba(0, 0, 0, 0.55));
}
</style>
