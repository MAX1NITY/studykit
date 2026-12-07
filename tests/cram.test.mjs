/**
 * The cram sheet is memorised, so a wrong line here is worse than no line.
 * These checks cover the two ways it can go wrong: a malformed table that
 * renders with cells in the wrong columns, and scope creep in the port list.
 *
 * The port list is the one with a right answer. Objective 2.1 of the 220-1201
 * objectives names fourteen entries and the sheet must carry exactly those:
 * every one of them, because a missing port is a lost mark, and no others,
 * because 587, 993, 161 and 123 are real ports that the exam does not ask
 * about and memorising them costs time this week.
 */
import assert from "node:assert/strict";
import { CRAM } from "../lib/exam/cram.ts";
import { DOMAINS } from "../lib/exam/core1.ts";

/** Objective 2.1, verbatim from the published objectives. */
const OBJECTIVE_PORTS = [
  "20, 21",
  "22",
  "23",
  "25",
  "53",
  "67, 68",
  "80",
  "110",
  "137-139",
  "143",
  "389",
  "443",
  "445",
  "3389",
];

const declared = new Set(
  DOMAINS.flatMap((d) => d.objectives.map((o) => o.id)),
);

for (const section of CRAM) {
  assert.ok(section.id, "every section needs an id");
  assert.ok(section.title, `${section.id}: needs a title`);
  assert.ok(section.why, `${section.id}: needs a line on why it is worth memory`);

  assert.ok(
    section.objective === "—" || declared.has(section.objective),
    `${section.id}: objective ${section.objective} is not in the Core 1 tree, ` +
      `so a weak result can never point at this section`,
  );

  assert.ok(
    section.table || section.notes,
    `${section.id}: carries neither a table nor notes`,
  );

  if (section.table) {
    const width = section.table.head.length;
    assert.ok(width >= 2, `${section.id}: a table needs at least two columns`);
    for (const [i, row] of section.table.rows.entries()) {
      assert.equal(
        row.length,
        width,
        `${section.id}: row ${i} has ${row.length} cells against ` +
          `${width} headings, so it will render shifted`,
      );
    }
  }
}

assert.ok(
  new Set(CRAM.map((s) => s.id)).size === CRAM.length,
  "section ids must be unique: they are the anchor links",
);

// ------------------------------------------------------------ the port list
const ports = CRAM.find((s) => s.id === "ports");
assert.ok(ports?.table, "the ports section must carry a table");

const listed = ports.table.rows.map((r) => r[0]);

assert.deepEqual(
  listed,
  OBJECTIVE_PORTS,
  "the port table must be exactly the fourteen entries named in objective " +
    "2.1, in order. A missing one is a lost mark; an extra one is time spent " +
    "on something the exam does not ask.",
);

for (const row of ports.table.rows) {
  assert.ok(
    row[2] && row[2].length > 8,
    `port ${row[0]}: needs a description of what it does, not just a name`,
  );
}

console.log(
  `cram sheet: ok - ${CRAM.length} sections, ${listed.length} ports, ` +
    `${CRAM.filter((s) => s.table).length} tables`,
);
