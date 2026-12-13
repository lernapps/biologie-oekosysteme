<script setup lang="ts">
import { computed, ref } from "vue";
import { folgen, fuelle, umschalten, type Knoten, type Pfeil } from "./Netzbild.ts";

const props = defineProps<{
  /** Titel des Bildes für Screenreader. */
  titel: string;
  /** Die Karten: Name, Rolle und Platz (x, y in Prozent). */
  knoten: {
    id: string;
    name: string;
    rolle: "erzeuger" | "verbraucher" | "zersetzer" | "biotop";
    x: number;
    y: number;
  }[];
  /** Pfeile von der Art, die gefressen wird, zu der, die frisst. */
  pfeile: { von: string; nach: string }[];
  /** Höhe der Zeichenfläche in Pixel (Breite ist 360). */
  hoehe: number;
  /** Namen der Rollen für die Legende. */
  erzeuger: string;
  verbraucher: string;
  zersetzer: string;
  /** Name der Rolle „Biotop“ (Nicht-Lebendes), nur wenn solche Karten vorkommen. */
  biotop?: string;
  /** Vorlage je Pfeil für die Liste unter dem Bild: {von} und {nach}. */
  pfeilText: string;
  /** Überschrift der Pfeilliste. */
  pfeilListe: string;
  /** Mit Knöpfen zum Entfernen einer Art. */
  entfernbar?: boolean;
  /** Beschriftung über den Knöpfen zum Entfernen. */
  entfernenText?: string;
  /** Vorlagen für die Folgen: {name} ist die betroffene Art, {art} die entfernte. */
  folgeMehr?: string;
  folgeWeniger?: string;
  folgeKein?: string;
  /** Satz vor den Folgen, wenn nichts entfernt ist, und ein Hinweis, dass es nur die ersten Folgen sind. */
  folgeStart?: string;
  /** Folge, wenn ein Zersetzer entfernt wird: {name} ist der Zersetzer. */
  folgeZersetzer?: string;
  folgeHinweis?: string;
}>();

const entfernt = ref<string[]>([]);
const BREITE = 360;
const KW = 104;
const KH = 36;

const nameVon = computed(() => Object.fromEntries(props.knoten.map((k) => [k.id, k.name])));
const ort = computed(() =>
  Object.fromEntries(
    props.knoten.map((k) => [
      k.id,
      { x: KW / 2 + 4 + (k.x / 100) * (BREITE - KW - 8), y: KH / 2 + 4 + (k.y / 100) * (props.hoehe - KH - 8) },
    ]),
  ),
);

function linie(p: Pfeil) {
  const a = ort.value[p.von];
  const b = ort.value[p.nach];
  if (!a || !b) return { x1: 0, y1: 0, x2: 0, y2: 0 };
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  // Start und Ende am Rand der Karte (Rechteck), nicht in der Mitte.
  const t = (w: number, h: number) =>
    Math.min(Math.abs(dx) > 0 ? w / 2 / Math.abs(dx) : Infinity, Math.abs(dy) > 0 ? h / 2 / Math.abs(dy) : Infinity);
  const s = t(KW + 6, KH + 6);
  return { x1: a.x + dx * s, y1: a.y + dy * s, x2: b.x - dx * s, y2: b.y - dy * s };
}

const lage = computed<Knoten[]>(() => props.knoten as Knoten[]);
const ergebnis = computed(() => folgen(props.pfeile, entfernt.value));
const folgeZeilen = computed(() => {
  const zeilen: string[] = [];
  const art = entfernt.value.map((id) => nameVon.value[id]).join(", ");
  for (const id of entfernt.value) {
    const k = props.knoten.find((x) => x.id === id);
    if (k && k.rolle === "zersetzer" && props.folgeZersetzer)
      zeilen.push(fuelle(props.folgeZersetzer, { name: k.name }));
  }
  for (const id of ergebnis.value.mehr)
    zeilen.push(fuelle(props.folgeMehr ?? "", { name: nameVon.value[id] ?? id, art }));
  for (const id of ergebnis.value.keinFutter)
    zeilen.push(fuelle(props.folgeKein ?? "", { name: nameVon.value[id] ?? id, art }));
  for (const id of ergebnis.value.weniger)
    if (!ergebnis.value.keinFutter.includes(id))
      zeilen.push(fuelle(props.folgeWeniger ?? "", { name: nameVon.value[id] ?? id, art }));
  return zeilen;
});

function schalte(id: string) {
  entfernt.value = umschalten(entfernt.value, id);
}
</script>

<template>
  <figure class="netz">
    <svg :viewBox="`0 0 ${BREITE} ${hoehe}`" role="img" :aria-label="titel" class="netz-svg">
      <defs>
        <marker id="netz-spitze" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" class="netz-spitze" />
        </marker>
      </defs>
      <g class="netz-pfeile">
        <line
          v-for="(p, i) in pfeile"
          :key="i"
          v-bind="linie(p)"
          marker-end="url(#netz-spitze)"
          :class="{ blass: entfernt.includes(p.von) || entfernt.includes(p.nach) }"
        />
      </g>
      <g v-for="k in lage" :key="k.id" :class="['karte', k.rolle, { weg: entfernt.includes(k.id) }]">
        <rect
          v-if="k.rolle === 'biotop'"
          :x="ort[k.id]!.x - KW / 2"
          :y="ort[k.id]!.y - KH / 2"
          :width="KW"
          :height="KH"
          rx="3"
          stroke-dasharray="5 3"
        />
        <rect
          v-else-if="k.rolle === 'verbraucher'"
          :x="ort[k.id]!.x - KW / 2"
          :y="ort[k.id]!.y - KH / 2"
          :width="KW"
          :height="KH"
          rx="3"
        />
        <rect
          v-else-if="k.rolle === 'erzeuger'"
          :x="ort[k.id]!.x - KW / 2"
          :y="ort[k.id]!.y - KH / 2"
          :width="KW"
          :height="KH"
          rx="18"
        />
        <polygon
          v-else
          :points="`${ort[k.id]!.x - KW / 2},${ort[k.id]!.y} ${ort[k.id]!.x - KW / 2 + 14},${ort[k.id]!.y - KH / 2} ${ort[k.id]!.x + KW / 2 - 14},${ort[k.id]!.y - KH / 2} ${ort[k.id]!.x + KW / 2},${ort[k.id]!.y} ${ort[k.id]!.x + KW / 2 - 14},${ort[k.id]!.y + KH / 2} ${ort[k.id]!.x - KW / 2 + 14},${ort[k.id]!.y + KH / 2}`"
        />
        <text :x="ort[k.id]!.x" :y="ort[k.id]!.y + 4.5" text-anchor="middle">{{ k.name }}</text>
      </g>
    </svg>
    <ul class="legende">
      <li><span class="zeichen erzeuger" aria-hidden="true"></span>{{ erzeuger }}</li>
      <li><span class="zeichen verbraucher" aria-hidden="true"></span>{{ verbraucher }}</li>
      <li v-if="knoten.some((k) => k.rolle === 'biotop')">
        <span class="zeichen biotop" aria-hidden="true"></span>{{ biotop }}
      </li>
      <li v-if="knoten.some((k) => k.rolle === 'zersetzer')">
        <span class="zeichen zersetzer" aria-hidden="true"></span>{{ zersetzer }}
      </li>
    </ul>
    <figcaption v-if="pfeile.length > 0" class="pfeilliste">
      <strong>{{ pfeilListe }}</strong>
      <ul>
        <li v-for="(p, i) in pfeile" :key="i">
          {{ fuelle(pfeilText, { von: nameVon[p.von] ?? p.von, nach: nameVon[p.nach] ?? p.nach }) }}
        </li>
      </ul>
    </figcaption>
    <div v-if="entfernbar" class="entfernen">
      <p class="bez">{{ entfernenText }}</p>
      <div class="knoepfe">
        <button
          v-for="k in knoten"
          :key="k.id"
          type="button"
          :aria-pressed="entfernt.includes(k.id)"
          :class="{ an: entfernt.includes(k.id) }"
          @click="schalte(k.id)"
        >
          {{ k.name }}
        </button>
      </div>
      <p v-if="entfernt.length === 0" class="folge">{{ folgeStart }}</p>
      <template v-else>
        <ul class="folgen" aria-live="polite">
          <li v-for="z in folgeZeilen" :key="z">{{ z }}</li>
        </ul>
        <p class="folge hinweis">{{ folgeHinweis }}</p>
      </template>
    </div>
  </figure>
</template>

<style scoped>
.netz {
  margin: 0;
}
.netz-svg {
  width: 100%;
  height: auto;
  max-width: 480px;
  display: block;
  margin: 0 auto;
}
.netz-pfeile line {
  stroke: var(--page-text);
  stroke-width: 2;
}
.netz-pfeile line.blass {
  opacity: 0.2;
}
.netz-spitze {
  fill: var(--page-text);
}
.karte rect,
.karte polygon {
  stroke: #1f2933;
  stroke-width: 1.5;
}
.karte text {
  font-size: 13px;
  fill: #1a1a1a;
  font-weight: 600;
}
.karte.erzeuger rect {
  fill: #b7e4a3;
}
.karte.verbraucher rect {
  fill: #ffd29a;
}
.karte.zersetzer polygon {
  fill: #d8bfa3;
}
.karte.biotop rect {
  fill: #d9dee3;
}
.karte.weg {
  opacity: 0.35;
}
.karte.weg text {
  text-decoration: line-through;
}
.legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
  font-size: 0.9rem;
}
.legende li {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.zeichen {
  display: inline-block;
  width: 1.1rem;
  height: 0.8rem;
  border: 1.5px solid #1f2933;
}
.zeichen.erzeuger {
  background: #b7e4a3;
  border-radius: 0.5rem;
}
.zeichen.verbraucher {
  background: #ffd29a;
  border-radius: 2px;
}
.zeichen.biotop {
  background: #d9dee3;
  border-style: dashed;
  border-radius: 2px;
}
.zeichen.zersetzer {
  background: #d8bfa3;
  clip-path: polygon(0 50%, 20% 0, 80% 0, 100% 50%, 80% 100%, 20% 100%);
  border: 0;
}
.pfeilliste {
  font-size: 0.9rem;
}
.pfeilliste ul {
  margin: 0.25rem 0;
  padding-left: 1.2rem;
}
.entfernen {
  margin-top: 0.75rem;
}
.bez {
  margin: 0 0 0.4rem;
  font-weight: 600;
}
.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.knoepfe button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1.5px solid var(--page-border);
  background: var(--page-surface);
  color: var(--page-text);
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}
.knoepfe button.an {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
}
.folge {
  margin: 0.6rem 0 0;
}
.folge.hinweis {
  font-size: 0.9rem;
  color: var(--page-muted);
}
.folgen {
  margin: 0.6rem 0 0;
  padding-left: 1.2rem;
}
</style>
