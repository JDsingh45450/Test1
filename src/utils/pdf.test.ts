import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PDFDocument } from 'pdf-lib';
import { gradeQuiz } from './grading';
import { generateQuizReportPdf } from './pdf';

test('generates valid multi-page A4 PDF with embedded Unicode fonts', async () => {
  const fonts = {
    regular: new Uint8Array(fs.readFileSync('public/fonts/DejaVuSans.ttf')),
    bold: new Uint8Array(fs.readFileSync('public/fonts/DejaVuSans-Bold.ttf')),
    mono: new Uint8Array(fs.readFileSync('public/fonts/JetBrainsMono-Regular.ttf')),
  };

  const grading = gradeQuiz({
    Q1: 'alu',
    Q2: {
      i: 'Modified Source Program',
      ii: 'Relocatable Machine Code',
      iii: 'Target Machine Code',
      iv: 'Memory',
      v: 'Executable Code',
    },
    Q3: 'C supports pointer arithmetic',
    Q5: { i: 'argc', ii: '1' },
    Q6: 'Input, output, arithmetic',
    Q7: 'A',
  });

  const pdfBytes = await generateQuizReportPdf({
    name: 'Zoë Müller-Ōta',
    submittedAt: '2026-12-25T15:30:00.000Z',
    grading,
    fonts,
  });

  assert.ok(pdfBytes.length > 5000, 'PDF should be non-trivial in size');

  const loaded = await PDFDocument.load(pdfBytes);
  const pages = loaded.getPages();
  assert.ok(pages.length >= 2, 'Full 19-question report should span multiple pages');
  const firstPage = pages[0];
  const { width, height } = firstPage.getSize();
  assert.ok(Math.abs(width - 595.28) < 1, 'Page width should be A4');
  assert.ok(Math.abs(height - 841.89) < 1, 'Page height should be A4');
});
