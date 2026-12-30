// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { FIELD_MANUALS } from './guidesData.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

test('all 8 free field manuals have existing PDF files in public/pdfs and complete AEO metadata', () => {
  assert.equal(FIELD_MANUALS.length, 8);
  const seenIds = new Set<string>();
  const seenFiles = new Set<string>();

  for (const m of FIELD_MANUALS) {
    assert.ok(!seenIds.has(m.id), `Duplicate manual id: ${m.id}`);
    seenIds.add(m.id);

    assert.ok(!seenFiles.has(m.pdfFilename), `Duplicate PDF filename: ${m.pdfFilename}`);
    seenFiles.add(m.pdfFilename);

    const diskPath = path.join(PUBLIC_DIR, 'pdfs', m.pdfFilename);
    assert.ok(fs.existsSync(diskPath), `Missing generated PDF on disk: ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 50_000, `PDF ${m.pdfFilename} looks unexpectedly small (${stat.size} bytes)`);

    assert.ok(m.aeoSummary.length >= 80, `AEO summary too short for ${m.id}`);
    assert.ok(m.highlights.length >= 3, `Expected >= 3 highlights for ${m.id}`);
    assert.ok(m.sdgs.length >= 2, `Expected >= 2 SDGs for ${m.id}`);
  }
});
