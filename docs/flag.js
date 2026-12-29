// Foreign-make flag for drone tender text. Plain word rules, no network calls.
// Each rule: [pattern, make, group]. Groups: "dfi" = on the Drone Federation of India's
// list of 16 Chinese brands, "cn" = another Chinese make, "other" = foreign, not Chinese.
export const RULES = [
  // brand names
  [/\bDJI\b/gi, "DJI", "dfi"],
  [/\bradio ?master\b/gi, "RadioMaster", "dfi"],
  [/\bspeedy ?bee\b/gi, "SpeedyBee", "dfi"],
  [/\bHGLRC\b/gi, "HGLRC", "dfi"],
  [/\bGEP-?RC\b/gi, "GEPRC", "dfi"],
  [/\bsky ?droid\b/gi, "Skydroid", "dfi"],
  [/\bT[- ]?motors?\b/gi, "T-Motor", "dfi"],
  [/\bEMAX\b/gi, "EMAX", "dfi"],
  [/\brun ?cam(era)?\b/gi, "RunCam", "dfi"],
  [/\bcaddx?(fpv)?\b/gi, "Caddx", "dfi"],
  [/\bhobby ?wing\b/gi, "Hobbywing", "dfi"],
  [/\bholybro\b/gi, "Holybro", "dfi"],
  [/\bfoxeer\b/gi, "Foxeer", "dfi"],
  [/\bi-?flight\b/gi, "iFlight", "dfi"],
  [/\bfly ?sky\b/gi, "FlySky", "dfi"],
  [/\bSIYI\b/gi, "SIYI", "dfi"],
  [/\b(autel|walksnail|happymodel|frsky|skyzone|readytosky|ready to sky|benewake|flywoo|eachine|toolkitrc|isdt|axisflying|micoair|cuav|matek(sys)?|brotherhobby|tattu|gens ?ace)\b/gi, null, "cn"],
  [/\bbeta ?fpv\b/gi, "BETAFPV", "cn"],
  [/\b(parrot|skydio|flir|fat ?shark|orqa|cubepilot|herelink|crossfire)\b/gi, null, "other"],
  // model names that give the make away
  [/\b(mavic|matrice|avata|tello|agras)\b/gi, "DJI", "dfi"],
  [/\bGEP-(?!RC)[A-Z0-9-]+/gi, "GEPRC", "dfi"],
  [/\b(nomad|TX16S|TX12|RP[1-4]|XR ?[1-4])\b/gi, "RadioMaster", "dfi"],
  [/\bBLS ?\d\dA\b/gi, "SpeedyBee", "dfi"],
  [/\b(MK ?15|MK ?32|HM ?30|ZR ?10|ZR ?30|A8 ?mini)\b/gi, "SIYI", "dfi"],
  [/\bx-?rotor\b/gi, "Hobbywing", "dfi"],
  [/\b(pixhawk ?)?6[CX] ?mini\b/gi, "Holybro", "dfi"],
  [/\b(MN\d{4}|AM\d{3})\b/g, "T-Motor", "dfi"],
  [/\bLAVA\b/g, "BETAFPV", "cn"],
  [/\bTF-?(luna|mini)\b/gi, "Benewake", "cn"],
  // added after the ten-tender test, which missed these
  [/\bM100 ?Pro\b/gi, "HGLRC", "dfi"],
  [/\bair unit 0?[34]\b|\bO[34]( lite| pro)? air unit\b|\bgoggles? ?v?3\b/gi, "DJI", "dfi"],
  [/\b(cube ?orange|here ?[34])\b/gi, "CubePilot", "other"],
];
// The buyer's own words on origin. GeM's standard Make in India and land-border
// clauses appear in almost every bid, so they must not match here.
export const BANS = /\b(no|non|not|without)\b[- ]?[^.;]{0,40}\bchin(a|ese)\b/gi;
export const INDIAN = /\bmade in india\b|\borigin\W{1,3}india\b|\bindian[- ]make\b|\bmake in india certificate\b|\bmake in india (\(MI+\) ?)?mandatory\b|\bof MII\b/gi;

export function check(raw) {
  const text = raw.replace(/\s+/g, " ");
  const near = (m) => text.slice(Math.max(0, m.index - 50), m.index + m[0].length + 50).trim();
  const makes = [];
  for (const [re, make, group] of RULES)
    for (const m of text.matchAll(re)) {
      const name = make || m[0];
      if (!makes.some((x) => x.make.toLowerCase() === name.toLowerCase()))
        makes.push({ make: name, group, word: m[0], near: near(m) });
    }
  const all = (re) => [...text.matchAll(re)].map((m) => ({ word: m[0], near: near(m) }));
  return { makes, bans: all(BANS), indian: all(INDIAN) };
}
