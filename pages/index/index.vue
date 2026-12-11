<template>
  <content-header
    title="OSLO"
    href="https://www.vlaanderen.be/digitaal-vlaanderen"
    subtitle="OSLO conformiteitsscore"
  />
  <vl-layout>
    <vl-region>
      <vl-grid>
        <vl-column width="10" width-s="12">
          <vl-title tag-name="h1" tag-style="h2" mod-no-space-bottom
            >OSLO Conformiteitsscore</vl-title
          >
          <introduction>
            <p>
              Beoordeel uw implementatie van een datastandaard aan de hand van
              de 7 toepassingsgebieden. Beantwoord elke vraag met
              <strong>ONVOLLEDIG</strong>, <strong>GEDEELTELIJK</strong> of
              <strong>VOLLEDIG</strong>. Elk antwoord levert punten op
              (respectievelijk 0, 1 of 3 punten), die gewogen per toepassingsgebied
              leiden tot een conformiteitsscore op 100.
            </p>
            <p class="vl-u-text--small">
              {{ answeredCount }} van {{ totalQuestions }} vragen beantwoord
            </p>
          </introduction>

          <vl-tabs
            :active-tab="activeTabIndex"
            :hash-change="false"
            @tab-change="onTabChange"
          >
            <vl-tab
              v-for="(principle, index) in principles"
              :key="principle.id"
              :id="principle.id"
              :label="`${index + 1}. ${principle.title}`"
            >
              <eci-question-group
                :principle="principle"
                :answers="answers"
                @answer="onAnswer"
              />

              <div class="vl-u-spacer--medium step-nav">
                <p class="vl-u-text--small step-nav__hint">
                  <template v-if="!isCurrentStepComplete">
                    Beantwoord eerst alle vragen van deze stap om verder te gaan
                    (nog {{ currentStepRemaining }} te beantwoorden).
                  </template>
                  <template v-else>
                    Deze stap is volledig beantwoord, je kan naar de volgende
                    stap.
                  </template>
                </p>
                <vl-button
                  mod-secondary
                  :mod-disabled="!isCurrentStepComplete"
                  @on-click="goToNextStep"
                >
                  {{ isLastPrinciple ? 'Bekijk resultaat' : 'Volgende stap' }}
                </vl-button>
              </div>
            </vl-tab>

            <vl-tab id="resultaat" label="Resultaat">
              <template v-if="hasAnswers">
                <eci-assessment-report :result="reportResult" />
              </template>
              <template v-else>
                <vl-alert mod-warning title="Nog geen antwoorden">
                  <p>
                    Beantwoord eerst minstens één vraag om een voorlopige score
                    te zien. De score wordt na elk antwoord berekend.
                  </p>
                </vl-alert>
              </template>

              <div class="result-actions">
                <vl-button
                  v-if="hasAnswers"
                  mod-secondary
                  mod-icon-before
                  icon="download"
                  a11y-label="Rapport opslaan als PDF"
                  @on-click="printReport"
                >
                  Opslaan als PDF
                </vl-button>
                <vl-button
                  mod-secondary
                  mod-icon-before
                  icon="refresh"
                  a11y-label="Score en antwoorden wissen"
                  @on-click="reset"
                >
                  Start opnieuw
                </vl-button>
              </div>
            </vl-tab>
          </vl-tabs>
          <div>
            <p class="vl-u-text--small disclaimer">
              De vragen zijn gebaseerd op
              <a
                href="https://github.com/Informatievlaanderen/OSLO-ECI/raw/refs/heads/main/documents/Conformiteitsscore%20-%20v1.0.0.pdf"
                target="_blank"
                rel="noopener noreferrer"
                >Conformiteitsscore v1.0.0</a
              >,
              <a
                href="https://github.com/Informatievlaanderen/OSLO-ECI/raw/refs/heads/main/documents/werkkader%20voor%20Codelijsten%20v1.0.0.pdf"
                target="_blank"
                rel="noopener noreferrer"
                >Werkkader voor Codelijsten v1.0.0</a
              >
              en
              <a
                href="https://github.com/Informatievlaanderen/OSLO-ECI/raw/refs/heads/main/documents/werkkader%20voor%20Implementiemodellen%20v1.0.0.pdf"
                target="_blank"
                rel="noopener noreferrer"
                >Werkkader voor Implementiemodellen v1.0.0</a
              >.
            </p>
          </div>
        </vl-column>
      </vl-grid>
    </vl-region>
  </vl-layout>
  <content-footer />
</template>

<script setup lang="ts">
import type { AnswerOption, Principle } from '~/types/eci'
import { PRINCIPLES } from '~/constants/eci-questions'
import { useAssessment } from '~/composables/useAssessment'
import { usePdfExport } from '~/composables/usePdfExport'

const {
  answers,
  answeredCount,
  totalQuestions,
  reportResult,
  setAnswer,
  reset,
} = useAssessment()

const { exportPdf } = usePdfExport()

const principles: Principle[] = PRINCIPLES

const activeTabIndex = ref(0)

/**
 * Gebruik een stabiele boolean (aantal beantwoorde vragen) om het
 * resultaat-paneel te tonen, niet de object-referentie van `result`:
 * `result` is een computed die bij élk antwoord een nieuw object oplevert.
 * Een `v-if="result"` zou het volledige rapport bij elke klik opnieuw
 * opbouwen (radardiagram, balken, tabel) → flikkerende container.
 */
const hasAnswers = computed(() => answeredCount.value > 0)

const isCurrentStepComplete = computed(() => {
  const principle = principles[activeTabIndex.value]
  if (!principle) {
    return true
  }
  return principle.questions.every(
    (question) => answers.value[question.id] !== undefined,
  )
})

const currentStepRemaining = computed(() => {
  const principle = principles[activeTabIndex.value]
  if (!principle) {
    return 0
  }
  return principle.questions.filter(
    (question) => answers.value[question.id] === undefined,
  ).length
})

const isLastPrinciple = computed(
  () => activeTabIndex.value === principles.length - 1,
)

const onAnswer = (questionId: string, option: AnswerOption): void => {
  setAnswer(questionId, option)
}

const onTabChange = (tab: { id: string; index?: number }): void => {
  // Houd de actieve stap-index in sync met de tabs-component, zodat het
  // "Volgende stap"-knoppenlogica de juiste stap gebruikt, ook wanneer de
  // gebruiker zelf op een tab klikt.
  const index =
    tab.index ??
    Math.max(
      0,
      principles.findIndex((p) => p.id === tab.id),
    )
  activeTabIndex.value = index
}

const printReport = (): void => {
  exportPdf()
}

const goToNextStep = (): void => {
  if (!isCurrentStepComplete.value) {
    return
  }
  // Naar het resultaat of de volgende stap
  activeTabIndex.value = Math.min(activeTabIndex.value + 1, principles.length)
  // De vl-tabs component focust de tab-link bovenaan de pagina, waardoor de
  // browser naar boven springt. Toon daarom na het wisselen het begin van de
  // nieuwe stap in beeld.
  nextTick(() => {
    const panel = document.querySelector('[role="tabpanel"]:not([hidden])')
    panel?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}
</script>

<style scoped lang="scss">
.step-nav {
  margin-top: 3.2rem;
  padding-top: 2.4rem;
  border-top: 0.1rem solid var(--vl-color-border);

  &__hint {
    margin: 0 0 1.2rem;
    color: var(--vl-color-text-muted, rgba(0, 0, 0, 0.55));
  }
}

.result-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-top: 2.4rem;
}

.disclaimer {
  margin-top: 1.2rem;
  color: var(--vl-color-text-muted, rgba(0, 0, 0, 0.55));
}

@media print {
  // Verberg alles behalve het resultaat-tabpanel
  .head,
  .content-footer,
  .disclaimer,
  .result-actions,
  .step-nav,
  .vl-tab__tab,
  .vl-tab__pane:not([hidden]) ~ .vl-tab__pane {
    display: none !important;
  }

  // Toon enkel het actieve tabpanel (resultaat)
  .vl-tab__pane:not([hidden]) {
    display: block !important;
    visibility: visible !important;
  }

  // Pagina-instellingen
  @page {
    margin: 1.5cm;
  }

  body {
    font-size: 11pt;
    line-height: 1.5;
  }
}
</style>
