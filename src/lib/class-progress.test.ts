import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classProgressPct } from "./class-progress";

const words = Array.from({ length: 10 }, (_, i) => `w${i}`);
const ok = (userId: string, wordId: string) => ({ userId, wordId, success: true });

describe("classProgressPct", () => {
  it("1 mot réussi sur 10 donne 10 %", () => {
    assert.equal(classProgressPct([ok("a", "w0")], ["a"], words), 10);
  });

  it("un mot réussi plusieurs fois ne compte qu'une fois", () => {
    assert.equal(classProgressPct([ok("a", "w0"), ok("a", "w0")], ["a"], words), 10);
  });

  it("compte les élèves qui n'ont rien révisé", () => {
    const rows = words.map((w) => ok("a", w));
    assert.equal(classProgressPct(rows, ["a", "b"], words), 50);
  });

  it("ignore les échecs, les autres mots et les autres élèves", () => {
    const rows = [
      { userId: "a", wordId: "w0", success: false },
      ok("a", "mot-perso"),
      ok("ancien-eleve", "w1"),
    ];
    assert.equal(classProgressPct(rows, ["a"], words), 0);
  });

  it("n'affiche 100 % que si tout est réussi", () => {
    const many = Array.from({ length: 300 }, (_, i) => `m${i}`);
    assert.equal(classProgressPct(many.slice(1).map((w) => ok("a", w)), ["a"], many), 99);
    assert.equal(classProgressPct(many.map((w) => ok("a", w)), ["a"], many), 100);
  });

  it("renvoie 0 sans élève ou sans mot", () => {
    assert.equal(classProgressPct([], [], words), 0);
    assert.equal(classProgressPct([], ["a"], []), 0);
  });
});
