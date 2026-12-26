import { useState } from 'react';
import { ArrowLeft, Download, RefreshCw } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { GradeStatus, GradedQuestionResult, GradingSummary, Question, RawAnswersMap } from '../types/quiz';
import { formatMarksLabel, formatSubmissionTimestamp } from '../utils/grading';
import { generateQuizReportPdf, loadLocalPdfFonts } from '../utils/pdf';
import { CpuDiagram } from './diagrams/CpuDiagram';
import { PipelineDiagram } from './diagrams/PipelineDiagram';
import { CodeFillDiagram } from './diagrams/CodeFillDiagram';
import {
  BrutalBackdropShapes,
  BrutalCoolCat,
  BrutalMugBuddy,
  BrutalRobotMascot,
  BrutalStickerBurst,
} from './brutal/BrutalDecor';

interface ResultsScreenProps {
  name: string;
  submittedAt: string;
  grading: GradingSummary;
  rawAnswers: RawAnswersMap;
  storageWarning?: string;
  testTitle?: string;
  modeLabel?: string;
  questions?: Question[];
  onBackToHub?: () => void;
  onPracticeAgain?: () => void;
}

function statusBadgeStyle(status: GradeStatus): string {
  switch (status) {
    case 'Correct':
      return 'bg-[#7A9A6B] text-[#181615]';
    case 'Partial':
      return 'bg-[#DFA026] text-[#181615]';
    case 'Incorrect':
      return 'bg-[#B83227] text-[#FFFCF7]';
    case 'Unanswered':
      return 'bg-[#2E7D9A] text-[#FFFCF7]';
  }
}

export function ResultsScreen({
  name,
  submittedAt,
  grading,
  rawAnswers,
  storageWarning,
  testTitle,
  modeLabel,
  questions = QUESTIONS,
  onBackToHub,
  onPracticeAgain,
}: ResultsScreenProps) {
  const [downloading, setDownloading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const countByStatus = (status: GradeStatus) =>
    grading.results.filter((r) => r.status === status).length;

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    setPdfError(null);
    try {
      const fonts = await loadLocalPdfFonts();
      const bytes = await generateQuizReportPdf({
        name,
        submittedAt,
        grading,
        fonts,
        testTitle,
        modeLabel,
      });
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const safeName =
        name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'learner';
      const safeTest = (testTitle ?? 'c-quiz')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const link = document.createElement('a');
      link.href = url;
      link.download = `${safeTest}-${safeName}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : 'Failed to generate PDF report. Please try again.'
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="brutal-canvas min-h-screen w-full px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden relative">
      <BrutalBackdropShapes />
      <div className="relative z-10 mx-auto w-full max-w-[720px] flex flex-col gap-6 text-left">
        {storageWarning && (
          <div
            role="alert"
            className="brutal-card-sm w-full bg-[#B83227] text-[#FFFCF7] p-4 text-[15px] font-extrabold"
          >
            {storageWarning}
          </div>
        )}

        {onBackToHub && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToHub}
              className="brutal-btn brutal-focus min-h-[48px] px-4 bg-[#DFD4C2] font-display font-extrabold text-[15px] text-[#181615] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[3]" aria-hidden="true" />
              <span>Back to Tests</span>
            </button>
            {onPracticeAgain && (
              <button
                type="button"
                onClick={onPracticeAgain}
                className="brutal-btn brutal-focus min-h-[48px] px-4 bg-[#62B89A] font-display font-extrabold text-[15px] text-[#181615] flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 stroke-[2.8]" aria-hidden="true" />
                <span>Practice Again</span>
              </button>
            )}
          </div>
        )}

        {/* Editorial victory poster summary card — Midnight Petrol Teal */}
        <section className="brutal-pop-in brutal-card bg-[#164452] overflow-visible relative">
          <BrutalStickerBurst
            bg="#C85A32"
            textColor="#FFFCF7"
            size={64}
            className="hidden sm:flex absolute -top-5 -right-4 z-20"
          >
            DONE!
          </BrutalStickerBurst>
          <div className="h-3.5 w-full rounded-t-[10px] brutal-stripes-apricot brutal-stripe-move border-b-[3.5px] border-[#181615]" aria-hidden="true" />
          <div className="p-5 sm:p-7 flex flex-col gap-5">
            <div className="flex items-center gap-2 -mb-2">
              <BrutalRobotMascot size={50} className="brutal-float-a" />
              <BrutalCoolCat size={48} className="brutal-float-b" />
              <BrutalMugBuddy size={48} className="brutal-float-a" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="brutal-stamp bg-[#DFD4C2] px-2.5 py-0.5 font-mono font-extrabold text-[11px] uppercase text-[#181615]">
                    {modeLabel ?? 'Final report'}
                  </span>
                  {testTitle && (
                    <span className="brutal-stamp bg-[#62B89A] px-2.5 py-0.5 font-mono font-extrabold text-[11px] uppercase text-[#181615]">
                      {testTitle}
                    </span>
                  )}
                </div>
                <h1 className="font-display font-extrabold text-[30px] sm:text-[38px] leading-[1.08] tracking-tight text-[#FFFCF7] break-words m-0">
                  {name}
                </h1>
                <p className="font-sans text-[15px] font-bold text-[#F5EFE4]/85 m-0">
                  Submitted {formatSubmissionTimestamp(submittedAt)}
                </p>
              </div>

              <div className="bg-[#FFFCF7] border-[3.5px] border-[#181615] rounded-[14px] shadow-[5px_5px_0_0_#99C4D2] px-5 py-3.5 flex sm:flex-col items-center justify-between gap-2 sm:gap-1 shrink-0 sm:rotate-2">
                <span className="font-display font-extrabold text-[34px] leading-none text-[#181615] tabular-nums">
                  {grading.totalScore} / {grading.maxScore}
                </span>
                <span className="bg-[#A8BC44] border-[2.5px] border-[#181615] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[17px] text-[#181615] tabular-nums">
                  {grading.percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="brutal-btn brutal-focus w-full min-h-[60px] bg-[#FFFCF7] text-[#181615] font-display font-extrabold text-[20px] flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Download className="w-6 h-6 stroke-[3]" aria-hidden="true" />
              <span>{downloading ? 'Preparing PDF...' : 'Download PDF'}</span>
            </button>

            {pdfError && (
              <p
                role="alert"
                className="brutal-card-sm text-[15px] font-extrabold text-[#FFFCF7] bg-[#B83227] px-4 py-2.5 m-0"
              >
                {pdfError}
              </p>
            )}
          </div>
        </section>

        {/* 4-column rich editorial status count strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="Score summary counts">
          {([
            ['Correct', '#7A9A6B', '#181615'],
            ['Partial', '#DFA026', '#181615'],
            ['Incorrect', '#B83227', '#FFFCF7'],
            ['Unanswered', '#2E7D9A', '#FFFCF7'],
          ] as Array<[GradeStatus, string, string]>).map(([label, hex, ink]) => (
            <div
              key={label}
              className="brutal-card-sm px-3.5 py-3 flex flex-col items-start gap-0.5"
              style={{ backgroundColor: hex, color: ink }}
            >
              <span className="font-display font-extrabold text-[28px] leading-none tabular-nums">
                {countByStatus(label)}
              </span>
              <span className="font-display font-bold text-[13px]">
                {label}
              </span>
            </div>
          ))}
        </section>

        {/* Full breakdown of all questions in order */}
        <section className="flex flex-col gap-6 pb-8" aria-label="Question breakdown">
          {grading.results.map((result: GradedQuestionResult) => (
            <article
              key={result.questionId}
              className="brutal-card bg-[#FFFCF7] overflow-hidden flex flex-col"
            >
              {/* Status header band */}
              <div
                className={`px-4 sm:px-5 py-3 border-b-[3.5px] border-[#181615] flex items-center justify-between gap-3 ${statusBadgeStyle(
                  result.status
                )}`}
              >
                <span className="font-display font-extrabold text-[17px]">
                  Q{result.number} &middot; {result.status}
                </span>
                <span className="bg-[#FFFCF7] border-[2.5px] border-[#181615] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[14px] text-[#181615] tabular-nums">
                  {result.earned} / {formatMarksLabel(result.max)}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col gap-4">
                <h2 className="font-display font-extrabold text-[20px] sm:text-[22px] leading-[1.24] text-[#161616] m-0">
                  {result.prompt}
                </h2>

                {result.kind === 'diagram_single_fill' && result.questionId === 'Q1' && (
                  <CpuDiagram
                    value={typeof rawAnswers.Q1 === 'string' ? rawAnswers.Q1 : ''}
                    readOnly
                  />
                )}

                {result.kind === 'diagram_pipeline' && result.questionId === 'Q2' && (
                  <PipelineDiagram
                    values={
                      rawAnswers.Q2 && typeof rawAnswers.Q2 === 'object' && !Array.isArray(rawAnswers.Q2)
                        ? rawAnswers.Q2
                        : {}
                    }
                    readOnly
                  />
                )}

                {result.kind === 'code_diagram_fills' && (() => {
                  const q = questions.find((item) => item.id === result.questionId);
                  if (!q || q.kind !== 'code_diagram_fills') return null;
                  const mapVal = rawAnswers[result.questionId];
                  return (
                    <CodeFillDiagram
                      codeLines={q.codeLines}
                      annotations={q.annotations}
                      values={
                        mapVal && typeof mapVal === 'object' && !Array.isArray(mapVal)
                          ? mapVal
                          : {}
                      }
                      readOnly
                    />
                  );
                })()}

                {result.code && result.kind !== 'code_diagram_fills' && (
                  <div className="border-[3px] border-[#161616] rounded-[12px] overflow-hidden bg-[#FFF8E8]">
                    <div className="bg-[#161616] px-3 py-1 font-mono font-bold text-[11px] text-[#FFF8E8]">
                      snippet.c
                    </div>
                    <pre className="brutal-code-inner w-full p-3.5 m-0 text-[#161616] whitespace-pre">
                      <code>{result.code}</code>
                    </pre>
                  </div>
                )}

                {result.command && (
                  <pre className="brutal-code w-full px-3.5 py-2.5 m-0 text-[#161616] whitespace-pre bg-[#FFF8E8]">
                    <code>{result.command}</code>
                  </pre>
                )}

                {result.options && result.options.length > 0 && (
                  <ul className="m-0 pl-0 list-none flex flex-col gap-1.5 text-[15px] text-[#161616]/90">
                    {result.options.map((opt) => (
                      <li key={opt.key} className="font-sans">
                        <span className="font-display font-extrabold">{opt.key})</span> {opt.label}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Subparts (Q2, Q4, Q5) */}
                {result.subparts && result.subparts.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {result.subparts.map((sub) => (
                      <div
                        key={sub.id}
                        className="border-[3px] border-[#161616] rounded-[12px] overflow-hidden"
                      >
                        <div
                          className={`px-3.5 py-2 border-b-[3px] border-[#181615] flex items-center justify-between gap-2 ${statusBadgeStyle(
                            sub.status
                          )}`}
                        >
                          <span className="font-display font-extrabold text-[14px]">
                            {sub.label} &middot; {sub.status}
                          </span>
                          <span className="font-display font-extrabold text-[14px] tabular-nums">
                            {sub.earned} / {sub.max}
                          </span>
                        </div>
                        <div className="p-3.5 bg-[#FFF8E8] flex flex-col gap-2 text-[15px]">
                          <p className="font-sans font-bold text-[#161616] m-0">
                            {sub.promptContext}
                          </p>
                          {sub.options && sub.options.length > 0 && (
                            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] text-[#161616]/85 tabular-nums">
                              {sub.options.map((opt) => (
                                <span key={opt.key}>
                                  {opt.key}) {opt.label}
                                </span>
                              ))}
                            </div>
                          )}
                          <p className="m-0 font-sans text-[#161616] break-words">
                            <span className="font-extrabold">Your answer:</span>{' '}
                            <span className="font-mono">{sub.submittedDisplay}</span>
                          </p>
                          <p className="m-0 font-sans text-[#161616] break-words">
                            <span className="font-extrabold">Correct answer:</span>{' '}
                            <span className="font-mono">{sub.correctDisplay}</span>
                          </p>
                          <p className="m-0 font-sans text-[#161616]/85">{sub.explanation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5 bg-[#FFF8E8] border-[3px] border-[#161616] rounded-[12px] p-4 text-[15px]">
                    <p className="m-0 font-sans text-[#161616] break-words whitespace-pre-wrap">
                      <span className="font-extrabold">Your answer:</span> {result.submittedDisplay}
                    </p>
                    <p className="m-0 font-sans text-[#161616] break-words">
                      <span className="font-extrabold">Correct answer:</span> {result.correctDisplay}
                    </p>
                    {result.matchedConcepts !== undefined && (
                      <p className="m-0 font-sans text-[#161616]">
                        <span className="font-extrabold">Matched concepts:</span>{' '}
                        {result.matchedConcepts.length > 0
                          ? result.matchedConcepts.join(', ')
                          : 'None'}
                      </p>
                    )}
                    {result.missingConcepts !== undefined && (
                      <p className="m-0 font-sans text-[#161616]">
                        <span className="font-extrabold">Missing concepts:</span>{' '}
                        {result.missingConcepts.length > 0
                          ? result.missingConcepts.join(', ')
                          : 'None'}
                      </p>
                    )}
                    <p className="m-0 font-sans text-[#161616]/90">{result.explanation}</p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
