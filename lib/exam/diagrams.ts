/**
 * Diagrams for the performance-based questions.
 *
 * Drawn rather than photographed so they stay legible at any size, work in
 * both themes without a second asset, and carry no licensing question. Every
 * stroke uses currentColor, so the diagram inherits the page's text colour;
 * the lettered markers are the answer targets the student assigns a label to.
 */

const BOX =
  'fill="none" stroke="currentColor" stroke-width="1.5" rx="2"';
const LINE = 'stroke="currentColor" stroke-width="1.5" fill="none"';
const LABEL =
  'fill="currentColor" font-size="11" font-family="ui-sans-serif, system-ui, sans-serif" text-anchor="middle"';
const MARK =
  'fill="currentColor" font-size="12" font-weight="600" font-family="ui-monospace, monospace" text-anchor="middle"';

/** A lettered answer target: a ringed letter pinned beside a component. */
function marker(x: number, y: number, letter: string) {
  return `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="${x}" y="${y + 4}" ${MARK}>${letter}</text>`;
}

const SOHO = `<svg viewBox="0 0 660 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Small office network topology with six lettered positions">
  <!-- the provider's side -->
  <path d="M40 60 q-14 0 -14 14 q0 14 14 14 h52 q16 0 16 -16 q0 -16 -16 -16 q-4 -14 -20 -14 q-16 0 -20 18 z" ${LINE}/>
  <text x="66" y="104" ${LABEL}>Internet</text>

  <rect x="150" y="48" width="86" height="42" ${BOX}/>
  <text x="193" y="74" ${LABEL}>?</text>
  ${marker(193, 112, "A")}

  <rect x="290" y="48" width="86" height="42" ${BOX}/>
  <text x="333" y="74" ${LABEL}>?</text>
  ${marker(333, 112, "B")}

  <rect x="430" y="48" width="86" height="42" ${BOX}/>
  <text x="473" y="74" ${LABEL}>?</text>
  ${marker(473, 112, "C")}

  <!-- wireless, hanging below the distribution point -->
  <rect x="290" y="196" width="86" height="42" ${BOX}/>
  <text x="333" y="222" ${LABEL}>?</text>
  ${marker(333, 260, "D")}
  <path d="M333 196 L473 90" ${LINE} stroke-dasharray="4 3"/>

  <!-- passive termination, then the outlets -->
  <rect x="560" y="48" width="70" height="42" ${BOX}/>
  <text x="595" y="74" ${LABEL}>?</text>
  ${marker(595, 112, "E")}

  <rect x="560" y="196" width="70" height="42" ${BOX}/>
  <text x="595" y="216" ${LABEL}>Wall</text>
  <text x="595" y="230" ${LABEL}>outlets</text>
  <path d="M595 90 L595 196" ${LINE}/>

  <path d="M110 69 H150" ${LINE}/>
  <path d="M236 69 H290" ${LINE}/>
  <path d="M376 69 H430" ${LINE}/>
  <path d="M516 69 H560" ${LINE}/>
</svg>`;

const MOTHERBOARD = `<svg viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ATX motherboard layout with six lettered positions">
  <rect x="24" y="24" width="512" height="392" ${BOX}/>

  <!-- processor -->
  <rect x="86" y="70" width="104" height="104" ${BOX}/>
  <text x="138" y="126" ${LABEL}>?</text>
  ${marker(60, 60, "A")}

  <!-- memory -->
  <rect x="236" y="62" width="14" height="150" ${BOX}/>
  <rect x="258" y="62" width="14" height="150" ${BOX}/>
  <rect x="280" y="62" width="14" height="150" ${BOX}/>
  <rect x="302" y="62" width="14" height="150" ${BOX}/>
  ${marker(276, 40, "B")}

  <!-- main power -->
  <rect x="470" y="62" width="30" height="92" ${BOX}/>
  ${marker(448, 46, "C")}

  <!-- expansion -->
  <rect x="70" y="246" width="250" height="16" ${BOX}/>
  <text x="195" y="259" ${LABEL}>?</text>
  ${marker(48, 254, "D")}

  <rect x="70" y="316" width="150" height="12" ${BOX}/>
  ${marker(48, 322, "F")}

  <!-- storage -->
  <rect x="430" y="300" width="80" height="18" ${BOX}/>
  <rect x="430" y="326" width="80" height="18" ${BOX}/>
  ${marker(406, 318, "E")}
</svg>`;

export const DIAGRAMS: Record<string, string> = {
  "soho-topology": SOHO,
  motherboard: MOTHERBOARD,
};

export function diagram(name: string | null | undefined): string | null {
  if (!name) return null;
  return DIAGRAMS[name] ?? null;
}
