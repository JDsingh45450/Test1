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
      return 'bg-[#B8F229] text-[#111111]';
    case 'Partial':
      return 'bg-[#FFD60A] text-[#111111]';
    case 'Incorrect':
      return 'bg-[#FF6B1A] text-[#111111]';
    case 'Unanswered':
      return 'bg-[#22C3E6] text-[#111111]';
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
            className="brutal-card-sm w-full bg-[#FF4238] text-white p-4 text-[15px] font-extrabold"
          >
            {storageWarning}
          </div>
        )}

        {onBackToHub && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToHub}
              className="brutal-btn brutal-focus min-h-[48px] px-4 bg-white font-display font-extrabold text-[15px] text-[#111111] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[3]" aria-hidden="true" />
              <span>Back to Tests</span>
            </button>
            {onPracticeAgain && (
              <button
                type="button"
                onClick={onPracticeAgain}
                className="brutal-btn brutal-focus min-h-[48px] px-4 bg-[#B8F229] font-display font-extrabold text-[15px] text-[#111111] flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 stroke-[2.8]" aria-hidden="true" />
                <span>Practice Again</span>
              </button>
            )}
          </div>
        )}

        {/* Arcade victory poster summary card */}
        <section className="brutal-pop-in brutal-card bg-[#FFD60A] overflow-visible relative">
          <BrutalStickerBurst
            bg="#FF6B1A"
            textColor="#111111"
            size={64}
            className="hidden sm:flex absolute -top-5 -right-4 z-20"
          >
            DONE!
          </BrutalStickerBurst>
          <div className="h-4 w-full rounded-t-[10px] brutal-stripes-cobalt brutal-stripe-move border-b-[4px] border-[#111111]" aria-hidden="true" />
          <div className="p-5 sm:p-7 flex flex-col gap-5">
            {/* Celebration Mascot Trio */}
            <div className="flex items-center gap-2 -mb-2">
              <BrutalRobotMascot size={50} className="brutal-float-a" />
              <BrutalCoolCat size={48} className="brutal-float-b" />
              <BrutalMugBuddy size={48} className="brutal-float-a" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="brutal-stamp bg-white px-2.5 py-0.5 font-mono font-extrabold text-[11px] uppercase text-[#111111]">
                    {modeLabel ?? 'Final report'}
                  </span>
                  {testTitle && (
                    <span className="brutal-stamp bg-[#22C3E6] px-2.5 py-0.5 font-mono font-extrabold text-[11px] uppercase text-[#111111]">
                      {testTitle}
                    </span>
                  )}
                </div>
                <h1 className="font-display font-extrabold text-[30px] sm:text-[38px] leading-[1.08] tracking-tight text-[#111111] break-words m-0">
                  {name}
                </h1>
                <p className="font-sans text-[15px] font-bold text-[#111111]/80 m-0">
                  Submitted {formatSubmissionTimestamp(submittedAt)}
                </p>
              </div>

              <div className="bg-white border-[4px] border-[#111111] rounded-[14px] shadow-[5px_5px_0_0_#2563EB] px-5 py-3.5 flex sm:flex-col items-center justify-between gap-2 sm:gap-1 shrink-0 sm:rotate-2">
                <span className="font-display font-extrabold text-[34px] leading-none text-[#111111] tabular-nums">
                  {grading.totalScore} / {grading.maxScore}
                </span>
                <span className="bg-[#B8F229] border-[3px] border-[#111111] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[17px] text-[#111111] tabular-nums">
                  {grading.percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="brutal-btn brutal-focus w-full min-h-[60px] bg-white text-[#161616] font-display font-extrabold text-[20px] flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Download className="w-6 h-6 stroke-[3]" aria-hidden="true" />
              <span>{downloading ? 'Preparing PDF...' : 'Download PDF'}</span>
            </button>

            {pdfError && (
              <p
                role="alert"
                className="brutal-card-sm text-[15px] font-extrabold text-white bg-[#FF4238] px-4 py-2.5 m-0"
              >
                {pdfError}
              </p>
            )}
          </div>
        </section>

        {/* 4-column status count strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="Score summary counts">
          {([
            ['Correct', '#B8F229'],
            ['Partial', '#FFD60A'],
            ['Incorrect', '#FF6B1A'],
            ['Unanswered', '#22C3E6'],
          ] as Array<[GradeStatus, string]>).map(([label, hex]) => (
            <div
              key={label}
              className="brutal-card-sm px-3.5 py-3 flex flex-col items-start gap-0.5"
              style={{ backgroundColor: hex }}
            >
              <span className="font-display font-extrabold text-[28px] leading-none text-[#161616] tabular-nums">
                {countByStatus(label)}
              </span>
              <span className="font-display font-bold text-[13px] text-[#161616]">
                {label}
              </span>
            </div>
          ))}
        </section>

        {/* Full breakdown of all 19 questions in order */}
        <section className="flex flex-col gap-6 pb-8" aria-label="Question breakdown">
          {grading.results.map((result: GradedQuestionResult) => (
            <article
              key={result.questionId}
              className="brutal-card bg-white overflow-hidden flex flex-col"
            >
              {/* Status header band */}
              <div
                className={`px-4 sm:px-5 py-3 border-b-[4px] border-[#161616] flex items-center justify-between gap-3 ${statusBadgeStyle(
                  result.status
                )}`}
              >
                <span className="font-display font-extrabold text-[17px] text-[#161616]">
                  Q{result.number} &middot; {result.status}
                </span>
                <span className="bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[14px] text-[#161616] tabular-nums">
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
                          className={`px-3.5 py-2 border-b-[3px] border-[#161616] flex items-center justify-between gap-2 ${statusBadgeStyle(
                            sub.status
                          )}`}
                        >
                          <span className="font-display font-extrabold text-[14px] text-[#161616]">
                            {sub.label} &middot; {sub.status}
                          </span>
                          <span className="font-display font-extrabold text-[14px] text-[#161616] tabular-nums">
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
