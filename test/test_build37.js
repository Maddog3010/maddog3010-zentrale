// Build 37: Vertrag mit der Integration – diese Datei erzeugt ha-fenster-heizung (tests/protokoll_vertrag.json, dort geprüft).
// Ändert sich das Format dort, muss die neue Datei hierher, sonst weist der Eingang Protokolle ab.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validLog } from "../src/protokoll.js";
const p = validLog(JSON.parse(readFileSync(new URL("./protokoll_vertrag.json", import.meta.url), "utf8")));
assert.deepEqual(p && { n: p.entries.length, mods: p.mods, ctx: p.entries[0].ctx }, { n: 2, mods: ["ev", "mu"], ctx: ["Warnung eins", "Warnung zwei"] });
console.log("test_build37 ok");
