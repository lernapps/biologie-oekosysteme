import { describe, expect, it } from "vite-plus/test";
import { folgen, fuelle, umschalten } from "./Netzbild.ts";

const pfeile = [
  { von: "linse", nach: "ente" },
  { von: "linse", nach: "schnecke" },
  { von: "alge", nach: "schnecke" },
  { von: "ente", nach: "fuchs" },
  { von: "schnecke", nach: "fuchs" },
];

describe("folgen", () => {
  it("nimmt man die Ente weg, kann die Wasserlinse zunehmen und der Fuchs hat weniger Futter", () => {
    const f = folgen(pfeile, ["ente"]);
    expect(f.mehr).toEqual(["linse"]);
    expect(f.weniger).toEqual(["fuchs"]);
    expect(f.keinFutter).toEqual([]);
  });
  it("hat jemand nur eine Nahrung, steht er danach ohne da", () => {
    const f = folgen([{ von: "linse", nach: "ente" }], ["linse"]);
    expect(f.keinFutter).toEqual(["ente"]);
  });
  it("ohne entfernte Art keine Folgen", () => {
    expect(folgen(pfeile, [])).toEqual({ mehr: [], weniger: [], keinFutter: [] });
  });
  it("zwei entfernte Arten zählen die Rest-Nahrung richtig", () => {
    const f = folgen(pfeile, ["ente", "schnecke"]);
    expect(f.keinFutter).toEqual(["fuchs"]);
  });
});

describe("hilfen", () => {
  it("fuelle setzt alle Platzhalter ein", () => {
    expect(fuelle("{name} und {art} und {name}", { name: "A", art: "B" })).toBe("A und B und A");
  });
  it("umschalten fügt hinzu und nimmt weg", () => {
    expect(umschalten([], "a")).toEqual(["a"]);
    expect(umschalten(["a", "b"], "a")).toEqual(["b"]);
  });
});
