import { PDFDocument, PDFFont, PDFPage, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { GradedQuestionResult, GradingSummary } from '../types/quiz';
import { formatMarksLabel, formatSubmissionTimestamp } from './grading';

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 44;
const MARGIN_TOP = 48;
const MARGIN_BOTTOM = 52;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

const COLOR_INK = rgb(0.086, 0.086, 0.086); // #161616
const COLOR_MUTED = rgb(0.32, 0.32, 0.32);
const COLOR_YELLOW = rgb(1.0, 0.871, 0.22); // #FFDE38
const COLOR_MINT = rgb(0.576, 0.91, 0.737); // #93E8BC
const COLOR_LILAC = rgb(0.765, 0.675, 1.0); // #C3ACFF
const COLOR_PINK = rgb(1.0, 0.522, 0.71); // #FF85B5
const COLOR_CREAM = rgb(1.0, 0.973, 0.91); // #FFF8E8
const COLOR_WHITE = rgb(1, 1, 1);

export interface PdfFontsBytes {
  regular: Uint8Array;
  bold: Uint8Array;
  mono: Uint8Array;
}

export interface PdfReportInput {
  name: string;
  submittedAt: string;
  grading: GradingSummary;
  fonts: PdfFontsBytes;
  testTitle?: string;
  modeLabel?: string;
  hideExplanations?: boolean;
}

function cleanTextForPdf(text: string): string {
  return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\t/g, '    ');
}

function sanitizeForFont(text: string, font: PDFFont): string {
  // Replace characters not encodable by the embedded font with '?' so PDF export never fails
  const cleaned = cleanTextForPdf(text);
  let out = '';
  for (const ch of cleaned) {
    if (ch === '\n') {
      out += ch;
      continue;
    }
    try {
      font.widthOfTextAtSize(ch, 10);
      out += ch;
    } catch {
      out += '?';
    }
  }
  return out;
}

function wrapParagraph(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const safe = sanitizeForFont(text, font);
  const paragraphs = safe.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (para === '') {
      lines.push('');
      continue;
    }
    const words = para.split(' ');
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine === '' ? word : `${currentLine} ${word}`;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine !== '') {
          lines.push(currentLine);
          currentLine = '';
        }
        // Handle single very long word by character wrapping.
        if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
          currentLine = word;
        } else {
          let chunk = '';
          for (const ch of word) {
            const next = chunk + ch;
            if (font.widthOfTextAtSize(next, fontSize) <= maxWidth) {
              chunk = next;
            } else {
              if (chunk !== '') lines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        }
      }
    }
    if (currentLine !== '') lines.push(currentLine);
  }

  return lines.length > 0 ? lines : [''];
}

function wrapCodePreservingIndent(code: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const safe = sanitizeForFont(code, font);
  const rawLines = safe.split('\n');
  const out: string[] = [];

  for (const rawLine of rawLines) {
    if (rawLine === '') {
      out.push('');
      continue;
    }
    if (font.widthOfTextAtSize(rawLine, fontSize) <= maxWidth) {
      out.push(rawLine);
      continue;
    }
    const leadingMatch = rawLine.match(/^(\s+)/);
    const indent = leadingMatch ? leadingMatch[1] : '';
    const continuationIndent = indent + '  ';
    let remaining = rawLine;
    let first = true;
    while (remaining.length > 0) {
      if (font.widthOfTextAtSize(remaining, fontSize) <= maxWidth) {
        out.push(remaining);
        break;
      }
      let cut = remaining.length;
      while (cut > 1 && font.widthOfTextAtSize(remaining.slice(0, cut), fontSize) > maxWidth) {
        cut--;
      }
      const spaceIdx = remaining.lastIndexOf(' ', cut);
      if (spaceIdx > indent.length) {
        out.push(remaining.slice(0, spaceIdx));
        remaining = continuationIndent + remaining.slice(spaceIdx + 1);
      } else {
        out.push(remaining.slice(0, cut));
        remaining = (first ? continuationIndent : continuationIndent) + remaining.slice(cut);
      }
      first = false;
    }
  }
  return out;
}

function statusFillColor(status: GradedQuestionResult['status']) {
  switch (status) {
    case 'Correct':
      return COLOR_MINT;
    case 'Partial':
      return COLOR_YELLOW;
    case 'Incorrect':
      return COLOR_PINK;
    case 'Unanswered':
      return COLOR_LILAC;
  }
}

export async function generateQuizReportPdf(input: PdfReportInput): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.registerFontkit(fontkit);
  const reportTitle = input.testTitle ? `${input.testTitle} Report` : 'C Quiz Report';
  pdfDoc.setTitle(`${reportTitle} - ${input.name}`);
  pdfDoc.setAuthor('GATE 2028 Study Hub');
  pdfDoc.setCreator('GATE 2028 Study Hub');

  const regularFont = await pdfDoc.embedFont(input.fonts.regular, { subset: true });
  const boldFont = await pdfDoc.embedFont(input.fonts.bold, { subset: true });
  const monoFont = await pdfDoc.embedFont(input.fonts.mono, { subset: true });

  const pages: PDFPage[] = [];
  let page = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
  pages.push(page);
  let y = A4_HEIGHT - MARGIN_TOP;

  const paintPageBackground = (target: PDFPage) => {
    target.drawRectangle({
      x: 0,
      y: 0,
      width: A4_WIDTH,
      height: A4_HEIGHT,
      color: COLOR_CREAM,
    });
  };
  paintPageBackground(page);

  const ensureSpace = (needed: number) => {
    if (y - needed < MARGIN_BOTTOM) {
      page = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
      pages.push(page);
      paintPageBackground(page);
      y = A4_HEIGHT - MARGIN_TOP;
    }
  };

  const drawTextLines = (
    lines: string[],
    x: number,
    font: PDFFont,
    size: number,
    lineHeight: number,
    color = COLOR_INK
  ) => {
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      page.drawText(line, {
        x,
        y: y - size,
        size,
        font,
        color,
      });
      y -= lineHeight;
    }
  };

  const drawCodeBlock = (code: string, x: number, width: number) => {
    const padX = 10;
    const padY = 8;
    const fontSize = 8.5;
    const lineHeight = 12;
    const wrapped = wrapCodePreservingIndent(code, monoFont, fontSize, width - padX * 2);
    const totalHeight = wrapped.length * lineHeight + padY * 2;
    ensureSpace(Math.min(totalHeight, 120));

    // If a code block spans across pages, chunk it cleanly.
    let idx = 0;
    while (idx < wrapped.length) {
      const available = y - MARGIN_BOTTOM - padY * 2;
      const maxLines = Math.max(1, Math.floor(available / lineHeight));
      const chunk = wrapped.slice(idx, idx + maxLines);
      const boxHeight = chunk.length * lineHeight + padY * 2;

      page.drawRectangle({
        x,
        y: y - boxHeight,
        width,
        height: boxHeight,
        color: COLOR_WHITE,
        borderColor: COLOR_INK,
        borderWidth: 1.5,
      });

      let cy = y - padY;
      for (const line of chunk) {
        page.drawText(line, {
          x: x + padX,
          y: cy - fontSize,
          size: fontSize,
          font: monoFont,
          color: COLOR_INK,
        });
        cy -= lineHeight;
      }
      y -= boxHeight + 6;
      idx += chunk.length;
      if (idx < wrapped.length) {
        ensureSpace(60);
      }
    }
  };

  // Summary Header Card
  const summaryHeight = 104;
  page.drawRectangle({
    x: MARGIN_X + 3,
    y: y - summaryHeight - 3,
    width: CONTENT_WIDTH,
    height: summaryHeight,
    color: COLOR_INK,
  });
  page.drawRectangle({
    x: MARGIN_X,
    y: y - summaryHeight,
    width: CONTENT_WIDTH,
    height: summaryHeight,
    color: COLOR_YELLOW,
    borderColor: COLOR_INK,
    borderWidth: 2,
  });

  const headerTitle = input.modeLabel ? `${reportTitle} · ${input.modeLabel}` : reportTitle;
  const safeTitle = sanitizeForFont(headerTitle, boldFont);
  page.drawText(safeTitle, {
    x: MARGIN_X + 16,
    y: y - 28,
    size: headerTitle.length > 28 ? 14 : 18,
    font: boldFont,
    color: COLOR_INK,
  });

  const safeName = sanitizeForFont(input.name, boldFont);
  const nameLines = wrapParagraph(`Name: ${safeName}`, boldFont, 11.5, CONTENT_WIDTH - 190);
  page.drawText(nameLines[0], {
    x: MARGIN_X + 16,
    y: y - 50,
    size: 11.5,
    font: boldFont,
    color: COLOR_INK,
  });
  if (nameLines.length > 1) {
    page.drawText(nameLines[1], {
      x: MARGIN_X + 16,
      y: y - 64,
      size: 10.5,
      font: boldFont,
      color: COLOR_INK,
    });
  }

  const submittedDisplay = sanitizeForFont(
    `Submitted: ${formatSubmissionTimestamp(input.submittedAt)}`,
    regularFont
  );
  page.drawText(submittedDisplay, {
    x: MARGIN_X + 16,
    y: y - 84,
    size: 9.5,
    font: regularFont,
    color: COLOR_INK,
  });

  // Score Box (top right of header card)
  const scoreBoxW = 148;
  const scoreBoxH = 72;
  const scoreBoxX = MARGIN_X + CONTENT_WIDTH - scoreBoxW - 14;
  const scoreBoxY = y - summaryHeight + 16;
  page.drawRectangle({
    x: scoreBoxX,
    y: scoreBoxY,
    width: scoreBoxW,
    height: scoreBoxH,
    color: COLOR_WHITE,
    borderColor: COLOR_INK,
    borderWidth: 1.8,
  });

  const scoreText = `${input.grading.totalScore} / ${input.grading.maxScore}`;
  const scoreW = boldFont.widthOfTextAtSize(scoreText, 21);
  page.drawText(scoreText, {
    x: scoreBoxX + (scoreBoxW - scoreW) / 2,
    y: scoreBoxY + 40,
    size: 21,
    font: boldFont,
    color: COLOR_INK,
  });

  const pctText = `${input.grading.percentage.toFixed(1)}%`;
  const pctW = boldFont.widthOfTextAtSize(pctText, 13);
  page.drawText(pctText, {
    x: scoreBoxX + (scoreBoxW - pctW) / 2,
    y: scoreBoxY + 18,
    size: 13,
    font: boldFont,
    color: COLOR_INK,
  });

  y -= summaryHeight + 22;

  // All 19 Questions in order
  for (const result of input.grading.results) {
    ensureSpace(120);

    // Top bar: Question number + status badge + marks
    const headerH = 26;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - headerH,
      width: CONTENT_WIDTH,
      height: headerH,
      color: statusFillColor(result.status),
      borderColor: COLOR_INK,
      borderWidth: 1.5,
    });

    page.drawText(`Q${result.number} · ${result.status}`, {
      x: MARGIN_X + 10,
      y: y - 17.5,
      size: 10.5,
      font: boldFont,
      color: COLOR_INK,
    });

    const marksText = `${result.earned} / ${formatMarksLabel(result.max)}`;
    const marksW = boldFont.widthOfTextAtSize(marksText, 10);
    page.drawText(marksText, {
      x: MARGIN_X + CONTENT_WIDTH - marksW - 10,
      y: y - 17.5,
      size: 10,
      font: boldFont,
      color: COLOR_INK,
    });

    y -= headerH + 10;

    // Prompt
    const promptLines = wrapParagraph(result.prompt, boldFont, 10.5, CONTENT_WIDTH);
    drawTextLines(promptLines, MARGIN_X, boldFont, 10.5, 14.5, COLOR_INK);
    y -= 4;

    // Q1 CPU diagram representation
    if (result.questionId === 'Q1') {
      const cpuDiagram = [
        '+-------+      +------------------+      +--------+',
        '| Input | ---> |       CPU        | ---> | Output |',
        '+-------+      |  [Control unit]  |      +--------+',
        '               |  [Registers]     |',
        `               |  [Answer: ${result.submittedDisplay === 'No answer' ? '___' : result.submittedDisplay}]`,
        '               +------------------+',
        '                        ^',
        '                        v',
        '                 +-------------+',
        '                 | Main memory |',
        '                 +-------------+',
      ].join('\n');
      drawCodeBlock(cpuDiagram, MARGIN_X, CONTENT_WIDTH);
    }

    // Q2 unified pipeline diagram representation
    if (result.questionId === 'Q2' && result.subparts) {
      const getVal = (id: string) => {
        const found = result.subparts?.find((s) => s.id === id);
        return !found || found.submittedDisplay === 'No answer' ? '___' : found.submittedDisplay;
      };
      const pipelineText = [
        '[ Source Program ]',
        '        |',
        '[ Preprocessor ]',
        '        |',
        `[ (i) ${getVal('i')} ]`,
        '        |',
        '[ Compiler ]',
        '        |',
        '[ Target Assembly Program ]',
        '        |',
        `[ Assembler ]  --->  Output of assembler is [ (v) ${getVal('v')} ]`,
        '        |',
        `[ (ii) ${getVal('ii')} ]  --->  It can be executed on any part of main [ (iv) ${getVal('iv')} ]`,
        '        |',
        '[ Linker & Loader ]',
        '        |',
        `[ (iii) ${getVal('iii')} ]`,
      ].join('\n');
      drawCodeBlock(pipelineText, MARGIN_X, CONTENT_WIDTH);
    }

    // Q5 annotated code diagram representation
    if (result.questionId === 'Q5' && result.subparts) {
      const getVal = (id: string) => {
        const found = result.subparts?.find((s) => s.id === id);
        return !found || found.submittedDisplay === 'No answer' ? '___' : found.submittedDisplay;
      };
      const q5Diagram = [
        '#include <stdio.h>',
        `int main() {              --->  [ (i) argv and ${getVal('i')} ]`,
        '    int a = 10, b = 20;',
        '    int c;',
        '    c = a + b;',
        '    printf("%d", c);',
        `    return 0;             --->  [ (ii) return ${getVal('ii')} if not compiles ]`,
        '}',
      ].join('\n');
      drawCodeBlock(q5Diagram, MARGIN_X, CONTENT_WIDTH);
    }

    // Code block
    if (result.code && result.questionId !== 'Q5') {
      drawCodeBlock(result.code, MARGIN_X, CONTENT_WIDTH);
    }
    if (result.command) {
      drawCodeBlock(result.command, MARGIN_X, CONTENT_WIDTH);
    }

    // Options for single_choice / multi_select
    if (result.options && result.options.length > 0) {
      for (const opt of result.options) {
        const optLines = wrapParagraph(`${opt.key}) ${opt.label}`, regularFont, 9.5, CONTENT_WIDTH - 14);
        drawTextLines(optLines, MARGIN_X + 10, regularFont, 9.5, 13, COLOR_MUTED);
      }
      y -= 4;
    }

    // Subparts (Q2 and Q4)
    if (result.subparts && result.subparts.length > 0) {
      for (const sub of result.subparts) {
        ensureSpace(72);
        page.drawRectangle({
          x: MARGIN_X + 8,
          y: y - 1.5,
          width: CONTENT_WIDTH - 8,
          height: 1.5,
          color: COLOR_INK,
        });
        y -= 10;

        const subHeader = `${sub.label} — ${sub.status} (${sub.earned}/${sub.max})`;
        page.drawText(sanitizeForFont(subHeader, boldFont), {
          x: MARGIN_X + 10,
          y: y - 9.5,
          size: 9.5,
          font: boldFont,
          color: COLOR_INK,
        });
        y -= 14;

        const ctxLines = wrapParagraph(sub.promptContext, regularFont, 9, CONTENT_WIDTH - 18);
        drawTextLines(ctxLines, MARGIN_X + 10, regularFont, 9, 12.5, COLOR_MUTED);

        if (sub.options && sub.options.length > 0) {
          const inlineOpts = sub.options.map((o) => `${o.key}) ${o.label}`).join('   ');
          const optLines = wrapParagraph(inlineOpts, monoFont, 8.2, CONTENT_WIDTH - 18);
          drawTextLines(optLines, MARGIN_X + 10, monoFont, 8.2, 11.5, COLOR_MUTED);
        }

        const subAnsLines = wrapParagraph(`Submitted: ${sub.submittedDisplay}`, regularFont, 9.2, CONTENT_WIDTH - 18);
        drawTextLines(subAnsLines, MARGIN_X + 10, regularFont, 9.2, 12.5, COLOR_INK);

        const corAnsLines = wrapParagraph(`Correct: ${sub.correctDisplay}`, boldFont, 9.2, CONTENT_WIDTH - 18);
        drawTextLines(corAnsLines, MARGIN_X + 10, boldFont, 9.2, 12.5, COLOR_INK);

        if (!input.hideExplanations && sub.explanation.trim()) {
          const expLines = wrapParagraph(`Note: ${sub.explanation}`, regularFont, 8.8, CONTENT_WIDTH - 18);
          drawTextLines(expLines, MARGIN_X + 10, regularFont, 8.8, 12, COLOR_MUTED);
        }
        y -= 5;
      }
    } else {
      // Standard single-item answer block
      const subLines = wrapParagraph(`Submitted answer: ${result.submittedDisplay}`, regularFont, 9.5, CONTENT_WIDTH);
      drawTextLines(subLines, MARGIN_X, regularFont, 9.5, 13, COLOR_INK);

      const corLines = wrapParagraph(`Correct answer: ${result.correctDisplay}`, boldFont, 9.5, CONTENT_WIDTH);
      drawTextLines(corLines, MARGIN_X, boldFont, 9.5, 13, COLOR_INK);

      if (result.matchedConcepts !== undefined || result.missingConcepts !== undefined) {
        const matchedText =
          result.matchedConcepts && result.matchedConcepts.length > 0
            ? result.matchedConcepts.join(', ')
            : 'None';
        const missingText =
          result.missingConcepts && result.missingConcepts.length > 0
            ? result.missingConcepts.join(', ')
            : 'None';
        drawTextLines(
          wrapParagraph(`Matched concepts: ${matchedText}`, regularFont, 9, CONTENT_WIDTH),
          MARGIN_X,
          regularFont,
          9,
          12.5,
          COLOR_INK
        );
        drawTextLines(
          wrapParagraph(`Missing concepts: ${missingText}`, regularFont, 9, CONTENT_WIDTH),
          MARGIN_X,
          regularFont,
          9,
          12.5,
          COLOR_INK
        );
      }

      if (!input.hideExplanations && result.explanation.trim()) {
        const expLines = wrapParagraph(`Explanation: ${result.explanation}`, regularFont, 9, CONTENT_WIDTH);
        drawTextLines(expLines, MARGIN_X, regularFont, 9, 12.5, COLOR_MUTED);
      }
    }

    y -= 16;
  }

  // Page numbers across every page
  const totalPages = pages.length;
  pages.forEach((p, idx) => {
    const label = `Page ${idx + 1} of ${totalPages}`;
    const labelW = regularFont.widthOfTextAtSize(label, 9);
    p.drawText(label, {
      x: A4_WIDTH - MARGIN_X - labelW,
      y: 26,
      size: 9,
      font: regularFont,
      color: COLOR_MUTED,
    });
    const footerLeft = sanitizeForFont(`${input.testTitle ?? 'C Quiz'} · ${input.name}`, regularFont);
    const truncatedLeft = wrapParagraph(footerLeft, regularFont, 9, A4_WIDTH - MARGIN_X * 2 - 90)[0];
    p.drawText(truncatedLeft, {
      x: MARGIN_X,
      y: 26,
      size: 9,
      font: regularFont,
      color: COLOR_MUTED,
    });
  });

  return pdfDoc.save();
}

export async function loadLocalPdfFonts(): Promise<PdfFontsBytes> {
  const [regularRes, boldRes, monoRes] = await Promise.all([
    fetch('/fonts/DejaVuSans.ttf'),
    fetch('/fonts/DejaVuSans-Bold.ttf'),
    fetch('/fonts/JetBrainsMono-Regular.ttf'),
  ]);

  if (!regularRes.ok || !boldRes.ok || !monoRes.ok) {
    throw new Error('Could not load bundled PDF fonts.');
  }

  const [regularBuf, boldBuf, monoBuf] = await Promise.all([
    regularRes.arrayBuffer(),
    boldRes.arrayBuffer(),
    monoRes.arrayBuffer(),
  ]);

  return {
    regular: new Uint8Array(regularBuf),
    bold: new Uint8Array(boldBuf),
    mono: new Uint8Array(monoBuf),
  };
}
