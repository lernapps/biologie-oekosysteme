import { describe, expect, it } from "vite-plus/test";
import { gehe, pruefe, type Ergebnis, type Schritt } from "./Bestimmungsschluessel.ts";

const schritte: Schritt[] = [
  { id: "a", frage: "Schwimmt sie?", ja: "b", nein: "c" },
  { id: "b", frage: "Winzig?", ja: "linse", nein: "rose" },
  { id: "c", frage: "Grasartig?", ja: "schilf", nein: "nessel" },
];
const ergebnisse: Ergebnis[] = [
  { id: "linse", name: "Wasserlinse", merkmal: "winzig" },
  { id: "rose", name: "Seerose", merkmal: "Schwimmblatt" },
  { id: "schilf", name: "Schilf", merkmal: "Halm" },
  { id: "nessel", name: "Brennnessel", merkmal: "gezähnt" },
];

describe("gehe", () => {
  it("steht am Anfang beim ersten Schritt", () => {
    const s = gehe(schritte, ergebnisse, "a", []);
    expect(s.schritt?.id).toBe("a");
    expect(s.pfad).toEqual([]);
  });
  it("führt bei Ja und Nein zu verschiedenen Arten", () => {
    expect(gehe(schritte, ergebnisse, "a", [true, true]).ergebnis?.name).toBe("Wasserlinse");
    expect(gehe(schritte, ergebnisse, "a", [true, false]).ergebnis?.name).toBe("Seerose");
    expect(gehe(schritte, ergebnisse, "a", [false, false]).ergebnis?.name).toBe("Brennnessel");
  });
  it("merkt sich den Weg", () => {
    const s = gehe(schritte, ergebnisse, "a", [false, true]);
    expect(s.pfad).toEqual([
      { frage: "Schwimmt sie?", antwort: false },
      { frage: "Grasartig?", antwort: true },
    ]);
  });
  it("meldet eine unbekannte Id", () => {
    expect(() => gehe(schritte, ergebnisse, "x", [])).toThrow();
  });
});

describe("pruefe", () => {
  it("findet keinen Fehler in einem guten Schlüssel", () => {
    expect(pruefe(schritte, ergebnisse, "a")).toEqual([]);
  });
  it("findet eine Schleife und ein nicht erreichbares Ergebnis", () => {
    const schlecht: Schritt[] = [{ id: "a", frage: "?", ja: "a", nein: "linse" }];
    const f = pruefe(schlecht, ergebnisse, "a");
    expect(f.some((x) => x.includes("Schleife"))).toBe(true);
    expect(f.some((x) => x.includes("nicht erreichbar"))).toBe(true);
  });
});
