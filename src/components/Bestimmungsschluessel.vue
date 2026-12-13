<script setup lang="ts">
import { computed, ref } from "vue";
import { gehe } from "./Bestimmungsschluessel.ts";

const props = defineProps<{
  /** Name des Schlüssels für Screenreader. */
  titel: string;
  /** Id des ersten Schritts. */
  start: string;
  /** Die Fragen mit dem Weg bei Ja und bei Nein. */
  schritte: { id: string; frage: string; ja: string; nein: string }[];
  /** Die Arten am Ende. */
  ergebnisse: { id: string; name: string; merkmal: string }[];
  /** Anleitung über den Knöpfen. */
  anleitung: string;
  ja: string;
  nein: string;
  zurueck: string;
  neu: string;
  /** Überschrift der Liste der bisherigen Antworten und des Ergebnisses. */
  weg: string;
  ergebnisText: string;
}>();

const antworten = ref<boolean[]>([]);
const stand = computed(() => gehe(props.schritte, props.ergebnisse, props.start, antworten.value));

function antwort(a: boolean) {
  antworten.value = [...antworten.value, a];
}
function schrittZurueck() {
  antworten.value = antworten.value.slice(0, -1);
}
function neustart() {
  antworten.value = [];
}
</script>

<template>
  <div class="schluessel" role="group" :aria-label="titel">
    <p class="anleitung">{{ anleitung }}</p>
    <div v-if="stand.schritt" class="frage" aria-live="polite">
      <p class="text">{{ stand.schritt.frage }}</p>
      <div class="knoepfe">
        <button type="button" @click="antwort(true)">{{ ja }}</button>
        <button type="button" @click="antwort(false)">{{ nein }}</button>
      </div>
    </div>
    <div v-else-if="stand.ergebnis" class="ergebnis" aria-live="polite">
      <p class="text">
        <strong>{{ ergebnisText }} {{ stand.ergebnis.name }}</strong
        ><br />{{ stand.ergebnis.merkmal }}
      </p>
    </div>
    <div v-if="stand.pfad.length > 0" class="weg">
      <p class="bez">{{ weg }}</p>
      <ol>
        <li v-for="(p, i) in stand.pfad" :key="i">
          {{ p.frage }} <strong>{{ p.antwort ? ja : nein }}</strong>
        </li>
      </ol>
      <div class="knoepfe">
        <button type="button" class="leise" @click="schrittZurueck">{{ zurueck }}</button>
        <button type="button" class="leise" @click="neustart">{{ neu }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.schluessel {
  border: 1.5px solid var(--page-border);
  border-radius: 8px;
  padding: 0.75rem;
  background: var(--page-surface);
}
.anleitung {
  margin: 0 0 0.5rem;
  color: var(--page-muted);
  font-size: 0.9rem;
}
.text {
  margin: 0 0 0.5rem;
}
.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
button {
  min-height: 44px;
  padding: 0.25rem 1rem;
  border: 1.5px solid var(--page-accent);
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}
button.leise {
  background: var(--page-surface);
  color: var(--page-text);
  border-color: var(--page-border);
}
.ergebnis {
  border-left: 4px solid var(--page-right);
  background: var(--page-right-background);
  padding: 0.5rem 0.75rem;
  margin-bottom: 0.5rem;
}
.bez {
  margin: 0.5rem 0 0.25rem;
  font-weight: 600;
}
ol {
  margin: 0 0 0.5rem;
  padding-left: 1.4rem;
}
</style>
