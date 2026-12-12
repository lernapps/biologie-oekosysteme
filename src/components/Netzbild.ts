// Netzbild: Karten und Pfeile „wird gefressen von“ am Teich, mit Rollen und „Art entfernen“.
// Pfeilrichtung: von = wird gefressen, nach = frisst. Die Spitze zeigt zum Fresser; Stoffe und Energie gehen mit.
// TODO(app-templates #405): Pfeilstil (Farbe, Form) nach der Festlegung des Kreislauf-/Netzpfeils anpassen (Prop `pfeilStil`).

export type Rolle = "erzeuger" | "verbraucher" | "zersetzer" | "biotop";

export interface Knoten {
  id: string;
  name: string;
  rolle: Rolle;
  x: number;
  y: number;
}

export interface Pfeil {
  von: string;
  nach: string;
}

export interface Folgen {
  /** Arten, die nun nicht mehr von der entfernten Art gefressen werden: können zunehmen. */
  mehr: string[];
  /** Arten, die die entfernte Art gefressen haben und ein Futter weniger haben. */
  weniger: string[];
  /** Arten, die danach gar keine Nahrung im Netz mehr haben. */
  keinFutter: string[];
}

/** Erste Folgen, wenn die Arten in `entfernt` aus dem Netz genommen werden. */
export function folgen(pfeile: Pfeil[], entfernt: string[]): Folgen {
  const weg = new Set(entfernt);
  const mehr = new Set<string>();
  const weniger = new Set<string>();
  const keinFutter = new Set<string>();
  for (const p of pfeile) {
    if (weg.has(p.nach) && !weg.has(p.von)) mehr.add(p.von);
    if (weg.has(p.von) && !weg.has(p.nach)) weniger.add(p.nach);
  }
  for (const art of weniger) {
    const rest = pfeile.filter((p) => p.nach === art && !weg.has(p.von));
    if (rest.length === 0) keinFutter.add(art);
  }
  return { mehr: [...mehr], weniger: [...weniger], keinFutter: [...keinFutter] };
}

/** Setzt {name}-Platzhalter in einer Vorlage ein. */
export function fuelle(vorlage: string, werte: Record<string, string>): string {
  let text = vorlage;
  for (const [schluessel, wert] of Object.entries(werte)) text = text.split(`{${schluessel}}`).join(wert);
  return text;
}

/** Schaltet eine Art in der Liste der entfernten Arten um. */
export function umschalten(entfernt: string[], id: string): string[] {
  return entfernt.includes(id) ? entfernt.filter((e) => e !== id) : [...entfernt, id];
}
