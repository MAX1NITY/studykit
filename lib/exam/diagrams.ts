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
/** The same as LABEL but ranged left, for a caption beside a drawing. */
const LABEL_LEFT =
  'fill="currentColor" font-size="11" font-family="ui-sans-serif, system-ui, sans-serif" text-anchor="start"';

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

const REAR_IO = `<svg viewBox="0 0 660 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Desktop rear input and output panel with six lettered positions">
  <rect x="24" y="40" width="612" height="160" ${BOX}/>

  <!-- two stacked rectangular ports, and the networking socket beside them -->
  <rect x="60" y="70" width="54" height="22" ${BOX}/>
  <rect x="60" y="104" width="54" height="22" ${BOX}/>
  ${marker(87, 158, "A")}

  <rect x="150" y="70" width="46" height="40" ${BOX}/>
  <rect x="166" y="110" width="14" height="10" ${BOX}/>
  ${marker(173, 158, "B")}

  <!-- the wider tapered video connector -->
  <path d="M236 76 h74 l-8 26 h-58 z" ${LINE}/>
  ${marker(273, 158, "C")}

  <!-- video connector with one squared and one chamfered corner -->
  <path d="M346 76 h64 v26 h-56 l-8 -8 z" ${LINE}/>
  ${marker(378, 158, "D")}

  <!-- the small oval -->
  <rect x="452" y="80" width="40" height="16" rx="8" ${BOX}/>
  ${marker(472, 158, "E")}

  <circle cx="548" cy="88" r="11" ${BOX}/>
  <circle cx="580" cy="88" r="11" ${BOX}/>
  <circle cx="612" cy="88" r="11" ${BOX}/>
  ${marker(580, 158, "F")}
</svg>`;

const PRINTER_PATH = `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Laser printer paper path with six lettered positions">
  <rect x="30" y="30" width="580" height="360" ${BOX}/>

  <!-- the stack of paper at the bottom -->
  <rect x="80" y="300" width="180" height="54" ${BOX}/>
  <text x="170" y="332" ${LABEL}>paper</text>
  ${marker(60, 327, "A")}

  <!-- the roller that lifts the top sheet -->
  <circle cx="286" cy="292" r="22" ${BOX}/>
  ${marker(286, 348, "B")}

  <!-- the large cylinder the image is written onto, and the roller beneath it -->
  <circle cx="330" cy="170" r="52" ${BOX}/>
  ${marker(330, 92, "C")}

  <circle cx="330" cy="248" r="20" ${BOX}/>
  ${marker(392, 262, "D")}

  <!-- the heated pair -->
  <circle cx="470" cy="196" r="24" ${BOX}/>
  <circle cx="470" cy="248" r="24" ${BOX}/>
  ${marker(470, 300, "E")}

  <!-- where finished pages land -->
  <rect x="430" y="70" width="150" height="44" ${BOX}/>
  ${marker(596, 92, "F")}

  <!-- the route a sheet takes -->
  <path d="M265 296 H308 q22 0 22 -24 L330 226" ${LINE} stroke-dasharray="5 4"/>
  <path d="M352 226 H446" ${LINE} stroke-dasharray="5 4"/>
  <path d="M470 172 V130 q0 -16 16 -16 H505" ${LINE} stroke-dasharray="5 4"/>
</svg>`;

const LAPTOP_INTERNALS = `<svg viewBox="0 0 660 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Laptop interior with the base cover removed, six lettered positions">
  <rect x="24" y="24" width="612" height="392" ${BOX}/>

  <!-- the large flat block along the near edge -->
  <rect x="120" y="280" width="400" height="106" ${BOX}/>
  ${marker(90, 333, "A")}

  <!-- two stacked slots -->
  <rect x="150" y="150" width="190" height="20" ${BOX}/>
  <rect x="150" y="180" width="190" height="20" ${BOX}/>
  ${marker(120, 175, "B")}

  <!-- the longer card -->
  <rect x="396" y="150" width="150" height="24" ${BOX}/>
  ${marker(572, 162, "C")}

  <!-- the shorter card -->
  <rect x="396" y="200" width="88" height="24" ${BOX}/>
  ${marker(510, 212, "D")}

  <!-- cooling, at the far edge -->
  <circle cx="200" cy="80" r="38" ${BOX}/>
  <path d="M238 80 H420" ${LINE} stroke-width="6"/>
  <rect x="420" y="62" width="60" height="36" ${BOX}/>
  ${marker(330, 40, "E")}

  <!-- the coin cell -->
  <circle cx="560" cy="300" r="20" ${BOX}/>
  ${marker(560, 350, "F")}
</svg>`;

const T568B = `<svg viewBox="0 0 660 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RJ45 plug with eight numbered pin positions">
  <!-- plug body with its latch -->
  <path d="M130 90 h400 v150 h-400 z" ${LINE}/>
  <path d="M290 90 v-34 h80 v34" ${LINE}/>

  <rect x="152" y="104" width="30" height="62" ${BOX}/>
  <text x="167" y="190" ${LABEL}>1</text>
  ${marker(167, 262, "A")}

  <rect x="198" y="104" width="30" height="62" ${BOX}/>
  <text x="213" y="190" ${LABEL}>2</text>
  ${marker(213, 262, "B")}

  <rect x="244" y="104" width="30" height="62" ${BOX}/>
  <text x="259" y="190" ${LABEL}>3</text>
  ${marker(259, 262, "C")}

  <rect x="290" y="104" width="30" height="62" ${BOX}/>
  <text x="305" y="190" ${LABEL}>4</text>
  ${marker(305, 262, "D")}

  <rect x="336" y="104" width="30" height="62" ${BOX}/>
  <text x="351" y="190" ${LABEL}>5</text>
  ${marker(351, 262, "E")}

  <rect x="382" y="104" width="30" height="62" ${BOX}/>
  <text x="397" y="190" ${LABEL}>6</text>
  ${marker(397, 262, "F")}

  <rect x="428" y="104" width="30" height="62" ${BOX}/>
  <text x="443" y="190" ${LABEL}>7</text>
  ${marker(443, 262, "G")}

  <rect x="474" y="104" width="30" height="62" ${BOX}/>
  <text x="489" y="190" ${LABEL}>8</text>
  ${marker(489, 262, "H")}
</svg>`;

const AP_CHANNELS = `<svg viewBox="0 0 660 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open plan office with four access points whose coverage overlaps">
  <rect x="24" y="24" width="612" height="352" ${BOX}/>

  <!-- coverage, drawn faintly so the overlaps are visible -->
  <circle cx="200" cy="140" r="130" ${LINE} stroke-dasharray="4 5"/>
  <circle cx="440" cy="140" r="130" ${LINE} stroke-dasharray="4 5"/>
  <circle cx="200" cy="268" r="130" ${LINE} stroke-dasharray="4 5"/>
  <circle cx="440" cy="268" r="130" ${LINE} stroke-dasharray="4 5"/>

  <rect x="176" y="120" width="48" height="26" ${BOX}/>
  ${marker(200, 180, "A")}

  <rect x="416" y="120" width="48" height="26" ${BOX}/>
  ${marker(440, 180, "B")}

  <rect x="176" y="248" width="48" height="26" ${BOX}/>
  ${marker(200, 308, "C")}

  <rect x="416" y="248" width="48" height="26" ${BOX}/>
  ${marker(440, 308, "D")}
</svg>`;

const ROUTER_PORTS = `<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rear panel of a small office wireless router with five lettered positions">
  <rect x="24" y="40" width="612" height="140" ${BOX}/>

  <!-- the port set apart from the group -->
  <rect x="60" y="72" width="44" height="38" ${BOX}/>
  <rect x="75" y="110" width="14" height="9" ${BOX}/>
  ${marker(82, 152, "A")}

  <!-- the group of four -->
  <rect x="158" y="72" width="44" height="38" ${BOX}/>
  <rect x="210" y="72" width="44" height="38" ${BOX}/>
  <rect x="262" y="72" width="44" height="38" ${BOX}/>
  <rect x="314" y="72" width="44" height="38" ${BOX}/>
  ${marker(258, 152, "B")}

  <rect x="414" y="80" width="52" height="22" ${BOX}/>
  ${marker(440, 152, "C")}

  <circle cx="520" cy="92" r="10" ${BOX}/>
  <circle cx="520" cy="92" r="4" ${BOX}/>
  ${marker(520, 152, "D")}

  <circle cx="588" cy="92" r="15" ${BOX}/>
  <circle cx="588" cy="92" r="5" ${BOX}/>
  ${marker(588, 152, "E")}
</svg>`;

/*
 * Where each tool is used, rather than what each tool looks like. Five tool
 * silhouettes drawn in flat line art are not reliably tellable apart, so that
 * version of this question tested drawing comprehension rather than whether
 * the student knows a punchdown from a crimper. The scene puts each tool's
 * job on the page instead: the answer comes from what is happening at the
 * lettered point, which is how the knowledge is actually used.
 */
const CABLE_RUN = `<svg viewBox="0 0 680 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A comms room and an office wall, with five lettered points where a cabling tool is needed">
  <text x="160" y="24" ${LABEL}>Comms room</text>
  <text x="510" y="24" ${LABEL}>Office</text>
  <path d="M340 36 L340 420" ${LINE} stroke-dasharray="5 5"/>

  <!-- A: loose conductors waiting to go into the back of the patch panel -->
  <rect x="74" y="56" width="196" height="44" ${BOX}/>
  <text x="172" y="83" ${LABEL}>Patch panel</text>
  <path d="M56 62 L74 62 M56 70 L74 70 M56 78 L74 78 M56 86 L74 86" ${LINE}/>
  <text x="172" y="120" ${LABEL}>Loose wires, not yet terminated</text>
  ${marker(172, 150, "A")}

  <!-- C: a switch port with nothing to plug into it -->
  <rect x="74" y="196" width="196" height="44" ${BOX}/>
  <text x="172" y="223" ${LABEL}>Switch</text>
  <rect x="236" y="206" width="20" height="24" ${BOX}/>
  <text x="172" y="260" ${LABEL}>One spare port, no device to hand</text>
  ${marker(172, 290, "C")}

  <!-- B: an unlabelled bundle arriving from the building -->
  <path d="M120 344 q52 30 104 0" ${LINE}/>
  <path d="M120 356 q52 30 104 0" ${LINE}/>
  <path d="M120 368 q52 30 104 0" ${LINE}/>
  <text x="172" y="400" ${LABEL}>Unlabelled bundle: which run is which?</text>
  ${marker(172, 428, "B")}

  <!-- D: a patch lead with a plug on one end and bare copper on the other -->
  <rect x="580" y="62" width="26" height="20" ${BOX}/>
  <path d="M470 72 L580 72" ${LINE}/>
  <path d="M452 64 L470 64 M452 72 L470 72 M452 80 L470 80" ${LINE}/>
  <text x="528" y="110" ${LABEL}>Patch lead, one end still bare</text>
  ${marker(528, 140, "D")}

  <!-- E: a finished run, both ends terminated, not yet proved -->
  <rect x="396" y="250" width="56" height="64" ${BOX}/>
  <text x="424" y="278" ${LABEL}>Wall</text>
  <text x="424" y="293" ${LABEL}>outlet</text>
  <rect x="604" y="250" width="56" height="64" ${BOX}/>
  <text x="632" y="278" ${LABEL}>Wall</text>
  <text x="632" y="293" ${LABEL}>outlet</text>
  <path d="M452 282 L604 282" ${LINE}/>
  <text x="528" y="348" ${LABEL}>Run terminated at both ends.</text>
  <text x="528" y="362" ${LABEL}>Does every pin reach its pin?</text>
  ${marker(528, 400, "E")}
</svg>`;

const STORAGE_BAY = `<svg viewBox="0 0 660 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Motherboard storage connectors and two drive types with five lettered positions">
  <rect x="28" y="30" width="330" height="200" ${BOX}/>
  <text x="193" y="22" ${LABEL}>Motherboard</text>

  <!-- A: M.2, a long thin slot ending at a mounting standoff -->
  <rect x="56" y="70" width="190" height="14" ${BOX}/>
  <path d="M60 70 L60 84" ${LINE}/>
  <circle cx="256" cy="77" r="5" ${BOX}/>
  ${marker(151, 116, "A")}

  <!-- B: SATA data, the narrow L-notched pair -->
  <rect x="268" y="150" width="20" height="40" ${BOX}/>
  <path d="M268 182 L288 182" ${LINE}/>
  <rect x="300" y="150" width="20" height="40" ${BOX}/>
  <path d="M300 182 L320 182" ${LINE}/>
  ${marker(294, 214, "B")}

  <!-- C: SATA power, wider and coming off the supply loom -->
  <rect x="404" y="40" width="64" height="20" ${BOX}/>
  <path d="M404 54 L468 54" ${LINE}/>
  <path d="M468 50 q40 0 40 30" ${LINE}/>
  <text x="546" y="54" ${LABEL}>From PSU</text>
  ${marker(436, 84, "C")}

  <!-- D: slim, no moving parts drawn, and an edge connector along one side -->
  <rect x="404" y="152" width="124" height="44" ${BOX}/>
  <path d="M404 186 L436 186 M444 186 L470 186" fill="none" stroke="currentColor" stroke-width="3.5"/>
  ${marker(466, 222, "D")}

  <!-- E: taller, with a platter and spindle visible through the lid -->
  <rect x="404" y="264" width="150" height="92" ${BOX}/>
  <circle cx="470" cy="310" r="34" ${BOX}/>
  <circle cx="470" cy="310" r="6" ${BOX}/>
  <path d="M504 288 q34 6 30 34" ${LINE}/>
  ${marker(479, 378, "E")}
</svg>`;

/*
 * Four array layouts, drawn as blocks on drives. Reading a layout is the
 * knowledge the RAID table only summarises: identical blocks side by side are
 * a mirror, alternating blocks are a stripe, and a parity block per row is
 * what distinguishes RAID 5 from either.
 */
const RAID_LAYOUTS = `<svg viewBox="0 0 680 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four RAID layouts showing data and parity blocks across their drives">
  <!-- A: two drives, blocks alternating between them -->
  <text x="40" y="34" ${LABEL_LEFT}>Layout A</text>
  <rect x="40" y="44" width="68" height="100" ${BOX}/>
  <rect x="124" y="44" width="68" height="100" ${BOX}/>
  <text x="74" y="72" ${LABEL}>D1</text><text x="158" y="72" ${LABEL}>D2</text>
  <text x="74" y="102" ${LABEL}>D3</text><text x="158" y="102" ${LABEL}>D4</text>
  <text x="74" y="132" ${LABEL}>D5</text><text x="158" y="132" ${LABEL}>D6</text>
  ${marker(116, 178, "A")}

  <!-- B: two drives, the same blocks on each -->
  <text x="300" y="34" ${LABEL_LEFT}>Layout B</text>
  <rect x="300" y="44" width="68" height="100" ${BOX}/>
  <rect x="384" y="44" width="68" height="100" ${BOX}/>
  <text x="334" y="72" ${LABEL}>D1</text><text x="418" y="72" ${LABEL}>D1</text>
  <text x="334" y="102" ${LABEL}>D2</text><text x="418" y="102" ${LABEL}>D2</text>
  <text x="334" y="132" ${LABEL}>D3</text><text x="418" y="132" ${LABEL}>D3</text>
  ${marker(376, 178, "B")}

  <!-- C: three drives, one parity block in every row, rotating -->
  <text x="40" y="254" ${LABEL_LEFT}>Layout C</text>
  <rect x="40" y="264" width="62" height="100" ${BOX}/>
  <rect x="112" y="264" width="62" height="100" ${BOX}/>
  <rect x="184" y="264" width="62" height="100" ${BOX}/>
  <text x="71" y="292" ${LABEL}>D1</text><text x="143" y="292" ${LABEL}>D2</text><text x="215" y="292" ${LABEL}>P</text>
  <text x="71" y="322" ${LABEL}>D3</text><text x="143" y="322" ${LABEL}>P</text><text x="215" y="322" ${LABEL}>D4</text>
  <text x="71" y="352" ${LABEL}>P</text><text x="143" y="352" ${LABEL}>D5</text><text x="215" y="352" ${LABEL}>D6</text>
  ${marker(143, 398, "C")}

  <!-- D: four drives as two mirrored pairs, striped across the pairs -->
  <text x="300" y="254" ${LABEL_LEFT}>Layout D</text>
  <rect x="300" y="264" width="62" height="100" ${BOX}/>
  <rect x="372" y="264" width="62" height="100" ${BOX}/>
  <rect x="470" y="264" width="62" height="100" ${BOX}/>
  <rect x="542" y="264" width="62" height="100" ${BOX}/>
  <text x="331" y="292" ${LABEL}>D1</text><text x="403" y="292" ${LABEL}>D1</text>
  <text x="501" y="292" ${LABEL}>D2</text><text x="573" y="292" ${LABEL}>D2</text>
  <text x="331" y="322" ${LABEL}>D3</text><text x="403" y="322" ${LABEL}>D3</text>
  <text x="501" y="322" ${LABEL}>D4</text><text x="573" y="322" ${LABEL}>D4</text>
  <text x="331" y="352" ${LABEL}>D5</text><text x="403" y="352" ${LABEL}>D5</text>
  <text x="501" y="352" ${LABEL}>D6</text><text x="573" y="352" ${LABEL}>D6</text>
  <path d="M300 378 L434 378" ${LINE}/>
  <path d="M470 378 L604 378" ${LINE}/>
  <text x="367" y="396" ${LABEL}>pair</text>
  <text x="537" y="396" ${LABEL}>pair</text>
  ${marker(452, 432, "D")}
</svg>`;

const PSU_CONNECTORS = `<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five power supply connectors with their pin counts, at five lettered positions">
  <!-- A: 24 pin, two rows of twelve -->
  <rect x="30" y="50" width="150" height="46" ${BOX}/>
  <path d="M42 62 h126 M42 84 h126" ${LINE} stroke-dasharray="6 4.5"/>
  <text x="105" y="120" ${LABEL}>24 pins</text>
  ${marker(105, 156, "A")}

  <!-- B: 8 pin, two rows of four, square body -->
  <rect x="236" y="50" width="76" height="46" ${BOX}/>
  <path d="M248 62 h52 M248 84 h52" ${LINE} stroke-dasharray="6 7"/>
  <text x="274" y="120" ${LABEL}>8 pins, one block</text>
  ${marker(274, 156, "B")}

  <!-- C: 6+2, drawn as a six block with a detachable two beside it -->
  <rect x="396" y="50" width="58" height="46" ${BOX}/>
  <rect x="460" y="50" width="26" height="46" ${BOX}/>
  <path d="M406 62 h38 M406 84 h38" ${LINE} stroke-dasharray="6 7"/>
  <path d="M468 62 h10 M468 84 h10" ${LINE}/>
  <text x="441" y="120" ${LABEL}>6 pins plus a detachable 2</text>
  ${marker(441, 156, "C")}

  <!-- D: SATA power, the flat wide L-shaped shell -->
  <path d="M60 220 h130 v26 h-124 l-6 -8 z" ${LINE}/>
  <path d="M72 228 h104" ${LINE} stroke-dasharray="4 5"/>
  <text x="125" y="272" ${LABEL}>Flat and wide, 15 contacts</text>
  ${marker(125, 300, "D")}

  <!-- E: Molex, four large round pins in one row -->
  <path d="M330 216 h104 l-8 34 h-88 z" ${LINE}/>
  <circle cx="348" cy="233" r="6" ${BOX}/>
  <circle cx="370" cy="233" r="6" ${BOX}/>
  <circle cx="392" cy="233" r="6" ${BOX}/>
  <circle cx="414" cy="233" r="6" ${BOX}/>
  <text x="382" y="272" ${LABEL}>4 large round pins</text>
  ${marker(382, 300, "E")}
</svg>`;

export const DIAGRAMS: Record<string, string> = {
  "soho-topology": SOHO,
  motherboard: MOTHERBOARD,
  "rear-io": REAR_IO,
  "printer-path": PRINTER_PATH,
  "laptop-internals": LAPTOP_INTERNALS,
  t568b: T568B,
  "ap-channels": AP_CHANNELS,
  "router-ports": ROUTER_PORTS,
  "cable-run": CABLE_RUN,
  "storage-bay": STORAGE_BAY,
  "raid-layouts": RAID_LAYOUTS,
  "psu-connectors": PSU_CONNECTORS,
};

export function diagram(name: string | null | undefined): string | null {
  if (!name) return null;
  return DIAGRAMS[name] ?? null;
}
