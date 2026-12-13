// Bestimmungsschlüssel: Ja-Nein-Fragen führen von Schritt zu Schritt zu einer Art.

export interface Schritt {
  id: string;
  frage: string;
  /** Id des nächsten Schritts oder Ergebnisses bei „Ja“. */
  ja: string;
  /** Id des nächsten Schritts oder Ergebnisses bei „Nein“. */
  nein: string;
}

export interface Ergebnis {
  id: string;
  name: string;
  /** Woran man die Art erkannt hat. */
  merkmal: string;
}

export interface Stand {
  /** Aktueller Schritt, solange es noch einen gibt. */
  schritt?: Schritt;
  ergebnis?: Ergebnis;
  /** Die bisherigen Antworten mit ihrer Frage. */
  pfad: { frage: string; antwort: boolean }[];
}

/** Geht den Schlüssel mit den Antworten durch (true = Ja). Unbekannte Ids ergeben einen Fehler. */
export function gehe(schritte: Schritt[], ergebnisse: Ergebnis[], start: string, antworten: boolean[]): Stand {
  const pfad: Stand["pfad"] = [];
  let aktuell = start;
  for (let i = 0; i <= antworten.length; i++) {
    const schritt = schritte.find((s) => s.id === aktuell);
    if (!schritt) {
      const ergebnis = ergebnisse.find((e) => e.id === aktuell);
      if (!ergebnis) throw new Error(`Unbekannte Id im Schlüssel: ${aktuell}`);
      return { ergebnis, pfad };
    }
    if (i === antworten.length) return { schritt, pfad };
    const antwort = antworten[i] as boolean;
    pfad.push({ frage: schritt.frage, antwort });
    aktuell = antwort ? schritt.ja : schritt.nein;
  }
  throw new Error("Zu viele Antworten");
}

/** Alle Wege durch den Schlüssel enden in einem Ergebnis, ohne Schleife. */
export function pruefe(schritte: Schritt[], ergebnisse: Ergebnis[], start: string): string[] {
  const fehler: string[] = [];
  const gesehen = new Set<string>();
  const besucht = new Set<string>();
  const lauf = (id: string, kette: string[]) => {
    if (kette.includes(id)) {
      fehler.push(`Schleife bei ${id}`);
      return;
    }
    const schritt = schritte.find((s) => s.id === id);
    if (!schritt) {
      if (!ergebnisse.some((e) => e.id === id)) fehler.push(`Unbekannte Id ${id}`);
      else gesehen.add(id);
      return;
    }
    besucht.add(id);
    lauf(schritt.ja, [...kette, id]);
    lauf(schritt.nein, [...kette, id]);
  };
  lauf(start, []);
  for (const e of ergebnisse) if (!gesehen.has(e.id)) fehler.push(`Ergebnis ${e.id} nicht erreichbar`);
  for (const s of schritte) if (!besucht.has(s.id)) fehler.push(`Schritt ${s.id} nicht erreichbar`);
  return fehler;
}
