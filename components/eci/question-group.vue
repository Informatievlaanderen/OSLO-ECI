<template>
  <div>
    <vl-title
      tag-name="h2"
      tag-style="h4"
      mod-no-space-bottom
      :id="`principe-${principle.id}`"
    >
      {{ principle.title }}
    </vl-title>
    <p>
      <strong>Gewicht: {{ principle.weight }}%</strong>
      — {{ principle.explanation }}
    </p>

    <vl-accordion class="vl-u-spacer--medium vl-u-spacer-top--medium" title="Bekijk een voorbeeld" mod-more :open="false">
      <p>{{ principle.example }}</p>
    </vl-accordion>

    <div
      v-for="question in principle.questions"
      :key="question.id"
      class="vl-u-spacer--medium"
    >
      <p class="vl-u-text--bold" :id="`${question.id}-label`">
        {{ question.text }}
      </p>
      <div
        class="vl-u-spacer--small"
        role="radiogroup"
        :aria-labelledby="`${question.id}-label`"
      >
        <vl-radio
          v-for="option in options"
          :key="`${question.id}-${option}`"
          :id="`${question.id}-${option}`"
          :model-value="answers[question.id]"
          :value="option"
          @update:model-value="onAnswer(question.id, option)"
        >
          <span class="vl-u-display-block vl-u-text--bold">{{ option }}</span>
          <span class="option-desc">{{ descriptionFor(option) }}</span>
        </vl-radio>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AnswerOption, Principle } from '~/types/eci'
import { ANSWER_OPTIONS, SCORE_MAPPING } from '~/constants/answer-options'

const props = defineProps<{
  principle: Principle
  answers: Record<string, AnswerOption>
}>()

const emit = defineEmits<{
  (e: 'answer', questionId: string, option: AnswerOption): void
}>()

const options: AnswerOption[] = [...ANSWER_OPTIONS]

const DESCRIPTION_MAP: Record<AnswerOption, string> = {
  ONVOLLEDIG:
    'De vereiste is niet gerealiseerd, niet aantoonbaar, alleen gepland, of het bewijs spreekt de claim tegen.',
  GEDEELTELIJK:
    'Een relevant deel is gerealiseerd en aantoonbaar, maar dekking, publicatie, correctheid, of toepassing is onvolledig.',
  VOLLEDIG:
    'De vereiste is volledig gerealiseerd binnen de scope en ondersteund door actueel, controleerbaar bewijs.',
}

const descriptionFor = (option: AnswerOption): string => DESCRIPTION_MAP[option]

const onAnswer = (questionId: string, option: AnswerOption): void => {
  emit('answer', questionId, option)
}
</script>

<style scoped lang="scss">
// Verborgen radio-input binnen een "relative" voorouder houden,
// zodat de browser bij focus niet naar boven scrollt.
:deep(.vl-radio) {
  position: relative;
}

// De antwoordopties naast elkaar tonen op desktop;
// op mobiel (max 767px) onder elkaar stapelen.
:deep([role='radiogroup']) {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;

  // Neutraliseer de standaard-margin van de design system
  // (.vl-radio:not(.vl-radio--block) heeft margin-right: 1.5rem)
  .vl-radio:not(.vl-radio--block) {
    margin-right: 0;
  }

  // Op mobiel onder elkaar stapelen
  @media screen and (max-width: 767px) {
    display: block;

    .vl-radio {
      display: block;
    }
  }
}

// De focusring van de design system rond de radiopunt (::after) altijd
// uitschakelen: bij een muisklik zou die ring als een flikkerende
// "highlighted box" rond de knop verschijnen. De geselecteerde staat is
// al duidelijk zichtbaar via de ingevulde stip (::before).
:deep(.vl-radio__toggle:focus + .vl-radio__label::after) {
  box-shadow: none;
  outline: none;
}

// Toetsenbordnavigatie behoudt wél een focusindicator, maar op het hele
// label in plaats van op de radiopunt, zodat die ook niet "flikkert".
:deep(.vl-radio__toggle:focus-visible + .vl-radio__label) {
  outline: 0.2rem solid var(--vl-theme-focus-outline-color, #3a78c6);
  outline-offset: 0.2rem;
}

// Voorbeeldtekst in de accordion als blockquote stijlen
:deep(.vl-accordion__content p) {
  padding: 1.2rem 1.6rem;
  margin: 0;
  border-left: 0.3rem solid var(--vl-theme-primary-color, #ffe615);
  background: var(--vl-color-bg-tint, #f7f9fc);
  line-height: 1.6;
  border-radius: 0 0.4rem 0.4rem 0;
  font-style: italic;
}

// Kleine grijze omschrijving onder de optienaam
.option-desc {
  display: block;
  margin-top: 0;
  line-height: 1;
  font-size: 1.3rem;
  color: var(--vl-color-text-muted, rgba(0, 0, 0, 0.55));
}
</style>
