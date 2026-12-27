import { useState } from 'react';
import { ArrowLeft, Download, PlayCircle, RefreshCw } from 'lucide-react';
import { GradeStatus, GradedQuestionResult, GradingSummary } from '../../types/quiz';
import { formatMarksLabel, formatSubmissionTimestamp } from '../../utils/grading';
import { generateQuizReportPdf, loadLocalPdfFonts } from '../../utils/pdf';
import {
  NewsBarcode,
  NewsEditorMascot,
  NewsMasthead,
  NewsOrnamentRule,
  NewsPressSeal,
  NewsRegistrationMarks,
  NewsTypewriterIcon,
} from './NewspaperDecor';

interface NewspaperResultsScreenProps {
  name: string;
  submittedAt: string;
  grading: GradingSummary;
  storageWarning?: string;
  testTitle: string;
  modeLabel: string;
  solutionVideoUrl?: string;
  solutionVideoLabel?: string;
  onBackToHub?: () => void;
  onPracticeAgain?: () => void;
}

export function NewspaperResultsScreen({
  name,
  submittedAt,
  grading,
  storageWarning,
  testTitle,
  modeLabel,
  solutionVideoUrl,
  solutionVideoLabel = 'Watch Solution Video',
  onBackToHub,
  onPracticeAgain,
}: NewspaperResultsScreenProps) {
  const [downloading, setDownloading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const countByStatus = (status: GradeStatus) =>
    grading.results.filter((r) => r.status === status).length;

  const mascotVariant =
    grading.percentage >= 75 ? 'newsboy' : grading.percentage >= 40 ? 'editor' : 'owl';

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
        hideExplanations: true,
      });
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const safeName =
        name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'student';
      const safeTest =
        testTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'dpp';
      const link = document.createElement('a');
      link.href = url;
      link.download = `${safeTest}-${safeName}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Failed to generate PDF report.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="news-stage w-full flex-1 px-3 sm:px-6 py-4 sm:py-8 overflow-x-hidden">
      <div className="mx-auto w-full max-w-[820px] flex flex-col gap-5 text-left">
        {storageWarning && (
          <div className="bg-[#000000] text-[#FFFFFF] px-4 py-3 news-font-wire font-bold text-[12px] uppercase">
            STOP PRESS: {storageWarning}
          </div>
        )}

        {onBackToHub && (
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBackToHub}
              className="news-btn min-h-[44px] px-3 sm:px-4 news-font-headline font-black text-[12px] sm:text-[14px] uppercase flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[3] shrink-0" />
              <span>Back to Tests</span>
            </button>
            {onPracticeAgain && (
              <button
                type="button"
                onClick={onPracticeAgain}
                className="news-btn-ink min-h-[44px] px-3 sm:px-5 news-font-headline font-black text-[12px] sm:text-[14px] uppercase flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.8] shrink-0" />
                <span>Reprint Practice</span>
              </button>
            )}
          </div>
        )}

        <NewsMasthead
          testTitle={testTitle}
          rightTop={`${grading.totalScore}/${grading.maxScore}`}
          rightBottom={`${grading.percentage.toFixed(1)}% SCORE`}
          leftTop={modeLabel.toUpperCase().includes('PRACTICE') ? 'PRACTICE' : 'OFFICIAL #1'}
          leftBottom="FINAL LEDGER"
          datelineRight="EXTRA! FINAL EDITION"
        />

        {/* Hero Score Front-Page Lead Story */}
        <NewsRegistrationMarks>
          <section className="news-box-thick bg-[#FFFFFF] overflow-hidden">
            <div className="bg-[#000000] text-[#FFFFFF] px-3.5 py-1.5 flex items-center justify-between gap-2 news-font-wire font-extrabold text-[9.5px] sm:text-[10px] tracking-[0.12em] uppercase">
              <span className="truncate">★ SPECIAL REPORT · RESULTS</span>
              <span className="shrink-0">{modeLabel}</span>
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-[2px] border-[#000000] pb-5">
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <NewsEditorMascot variant={mascotVariant} size={74} className="shrink-0" />
                  <div className="min-w-0">
                    <span className="news-font-wire font-extrabold text-[10px] tracking-[0.14em] uppercase border-[1.5px] border-[#000000] px-2 py-0.5 inline-block mb-1.5">
                      BYLINE
                    </span>
                    <h1 className="news-font-headline font-black text-[28px] sm:text-[36px] leading-[1.05] text-[#000000] m-0 break-words">
                      {name}
                    </h1>
                    <p className="news-font-body italic text-[12px] sm:text-[13px] text-[#000000] mt-1 m-0">
                      Published {formatSubmissionTimestamp(submittedAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                  <NewsTypewriterIcon size={48} className="hidden sm:block" />
                  <NewsPressSeal
                    topText="FINAL"
                    centerTop={`${grading.totalScore}/${grading.maxScore}`}
                    centerBottom={`${grading.percentage.toFixed(1)}%`}
                    size={98}
                    className="rotate-[-4deg]"
                  />
                </div>
              </div>

              {/* Action Buttons: Solution Video + Download PDF */}
              <div className="flex flex-col sm:flex-row gap-3">
                {solutionVideoUrl && (
                  <a
                    href={solutionVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="news-btn-ink flex-1 min-h-[54px] px-5 news-font-headline font-black text-[16px] sm:text-[17px] uppercase tracking-wide flex items-center justify-center gap-2 no-underline"
                  >
                    <PlayCircle className="w-5 h-5 stroke-[2.8] shrink-0" />
                    <span>{solutionVideoLabel}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloading}
                  className="news-btn flex-1 min-h-[54px] px-5 news-font-headline font-black text-[16px] sm:text-[17px] uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-5 h-5 stroke-[2.8] shrink-0" />
                  <span>{downloading ? 'Printing PDF...' : 'Download PDF'}</span>
                </button>
              </div>

              {pdfError && (
                <p className="m-0 bg-[#000000] text-[#FFFFFF] px-4 py-2 news-font-wire font-bold text-[12px] uppercase">
                  ERROR: {pdfError}
                </p>
              )}

              {/* 4 Pure B&W Tally Columns */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-[2px] border-[#000000]">
                {(['Correct', 'Partial', 'Incorrect', 'Unanswered'] as GradeStatus[]).map(
                  (label, i) => {
                    const isInverted = label === 'Correct';
                    const isHatched = label === 'Incorrect';
                    return (
                      <div
                        key={label}
                        className={`p-3 flex flex-col gap-0.5 ${
                          i < 3 ? 'border-b-[2px] sm:border-b-0 sm:border-r-[2px] border-[#000000]' : ''
                        } ${i === 1 ? 'border-l-[2px] sm:border-l-0' : ''} ${
                          isInverted
                            ? 'bg-[#000000] text-[#FFFFFF]'
                            : isHatched
                              ? 'news-hatch text-[#000000]'
                              : 'bg-[#FFFFFF] text-[#000000]'
                        }`}
                      >
                        <span
                          className={`news-font-wire font-extrabold text-[9.5px] tracking-[0.14em] uppercase w-fit ${
                            isHatched ? 'bg-[#FFFFFF] px-1' : ''
                          }`}
                        >
                          {label}
                        </span>
                        <span
                          className={`news-font-headline font-black text-[30px] leading-none tabular-nums w-fit ${
                            isHatched ? 'bg-[#FFFFFF] px-1' : ''
                          }`}
                        >
                          {countByStatus(label)}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 news-font-wire font-bold text-[9.5px] tracking-[0.12em] uppercase pt-1">
                <span>ONLY YOUR ANSWER &amp; CORRECT ANSWER ARE PRINTED BELOW.</span>
                <NewsBarcode code="REPORT-CF1-2028" />
              </div>
            </div>
          </section>
        </NewsRegistrationMarks>

        <NewsOrnamentRule label="ANSWER KEY LEDGER" />

        {/* Question Breakdown — STRICTLY User Answer + Correct Answer (ZERO Explanations) */}
        <section className="flex flex-col gap-4 pb-10" aria-label="Question breakdown">
          {grading.results.map((result: GradedQuestionResult) => {
            const isCorrect = result.status === 'Correct';
            const lines = result.code ? result.code.split('\n') : [];
            return (
              <article key={result.questionId} className="news-box bg-[#FFFFFF] overflow-hidden">
                <div
                  className={`px-4 py-2 border-b-[2px] border-[#000000] flex items-center justify-between gap-2 ${
                    isCorrect ? 'bg-[#000000] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#000000] news-halftone'
                  }`}
                >
                  <span
                    className={`news-font-wire font-extrabold text-[11px] tracking-[0.12em] uppercase ${
                      isCorrect ? '' : 'bg-[#FFFFFF] border border-[#000000] px-2 py-0.5'
                    }`}
                  >
                    Q{String(result.number).padStart(2, '0')} · {result.status}
                  </span>
                  <span
                    className={`news-font-wire font-extrabold text-[11px] tabular-nums ${
                      isCorrect
                        ? 'border border-[#FFFFFF] px-2 py-0.5'
                        : 'bg-[#000000] text-[#FFFFFF] px-2 py-0.5'
                    }`}
                  >
                    {result.earned}/{formatMarksLabel(result.max)}
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-3.5">
                  <h2 className="news-font-headline font-black text-[18px] sm:text-[21px] leading-[1.22] m-0 text-[#000000]">
                    {result.prompt}
                  </h2>

                  {result.code && (
                    <div className="border-[2px] border-[#000000] overflow-x-auto bg-[#FFFFFF] py-2">
                      <table className="w-full border-collapse news-font-wire text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#000000]">
                        <tbody>
                          {lines.map((line, i) => (
                            <tr key={i}>
                              <td className="select-none text-right pr-2.5 pl-2.5 border-r border-[#000000] w-[36px] align-top tabular-nums">
                                {String(i + 1).padStart(2, '0')}
                              </td>
                              <td className="pl-3 pr-3 whitespace-pre font-semibold">
                                {line || ' '}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 border-[2px] border-[#000000]">
                    <div className="p-3 bg-[#FFFFFF] border-b-[2px] sm:border-b-0 sm:border-r-[2px] border-[#000000]">
                      <span className="news-font-wire font-extrabold text-[9.5px] tracking-[0.14em] uppercase block mb-0.5">
                        YOUR ANSWER
                      </span>
                      <span className="news-font-wire font-extrabold text-[15px] text-[#000000] break-words">
                        {result.submittedDisplay}
                      </span>
                    </div>

                    <div className="p-3 bg-[#000000] text-[#FFFFFF]">
                      <span className="news-font-wire font-extrabold text-[9.5px] tracking-[0.14em] uppercase block mb-0.5">
                        CORRECT ANSWER
                      </span>
                      <span className="news-font-wire font-extrabold text-[15px] text-[#FFFFFF] break-words">
                        {result.correctDisplay}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
