// node test_flag.mjs
import assert from "node:assert";
import { check } from "./docs/flag.js";
const makes = (t) => check(t).makes.map((m) => m.make).sort().join();
assert.equal(makes("GEP-Mark4-10 frame"), "GEPRC");
assert.equal(makes("BLS 35A Mini V2, RUN CAMERA, TF-Luna"), "Benewake,RunCam,SpeedyBee");
assert.equal(makes("Air Unit 04 with Digital Goggle V3 and M100 Pro GPS"), "DJI,HGLRC");
assert.equal(makes("Cube Orange Plus and Here4"), "CubePilot");
assert.equal(check("cube orange").makes[0].group, "other");
// ordinary tender wording and GeM's standard clauses must stay quiet
const plain = `Preference shall be given to Class 1 local supplier as defined in public procurement (Preference to Make in India), Order 2017.
Any bidder from a country which shares a land border with India will be eligible to bid only if registered. Vitreous China cisterns.
BLDC motor 2807 1300KV, 5.8 GHz VTX, in-flight data, flight controller, micro servo motor, delivery from the date of original order.`;
assert.deepEqual(check(plain), { makes: [], bans: [], indian: [] });
for (const t of ["NO CHINESE PRODUCT ARE AUTHORIZED", "ITEMS SHOULD BE NON-CHINESE ORIGIN", "does not belongs to CHINA origin"]) assert.equal(check(t).bans.length, 1, t);
for (const t of ["Country of Origin: India", "only Indian Make items", "Make in India (MI) Mandatory", "Make in India Certificate"]) assert.equal(check(t).indian.length, 1, t);
console.log("ok");
