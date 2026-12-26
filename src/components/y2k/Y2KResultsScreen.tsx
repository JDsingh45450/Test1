import { useState } from 'react';
import { ArrowLeft, Download, PlayCircle, RefreshCw } from 'lucide-react';
import { GradeStatus, GradedQuestionResult, GradingSummary } from '../../types/quiz';
import { formatMarksLabel, formatSubmissionTimestamp } from '../../utils/grading';
import { generateQuizReportPdf, loadLocalPdfFonts } from '../../utils/pdf';
import { Y2KBackdropAccents, Y2KMiniCD, Y2KSparkle, getY2KTheme } from './Y2KDecor';

interface Y2KResultsScreenProps {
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

function statusGrad(status: GradeStatus): string {
  switch (status) {
    case 'Correct':
      return 'linear-gradient(90deg, #00FFA6 0%, #A8FF00 100%)';
    case 'Partial':
      return 'linear-gradient(90deg, #FFF000 0%, #FF7A00 100%)';
    case 'Incorrect':
      return 'linear-gradient(90deg, #FF2EA6 0%, #FF4D6D 100%)';
    case 'Unanswered':
      return 'linear-gradient(90deg, #C3ACFF 0%, #00E5FF 100%)';
  }
}

export function Y2KResultsScreen({
  name,
  submittedAt,
  grading,
  storageWarning,
  testTitle,
  modeLabel,
  solutionVideoUrl,
  solutionVideoLabel = 'Watch Solution Discussion Video',
  onBackToHub,
  onPracticeAgain,
}: Y2KResultsScreenProps) {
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
    <main className="y2k-stage w-full px-4 sm:px-6 py-6 sm:py-9 overflow-x-hidden flex-1">
      <Y2KBackdropAccents />

      <div className="relative z-10 mx-auto w-full max-w-[740px] flex flex-col gap-5 text-left">
        {storageWarning && (
          <div className="rounded-[14px] border-[2px] border-white bg-[#FF2EA6] text-white px-4 py-3 font-display font-extrabold text-[14px]">
            {storageWarning}
          </div>
        )}

        {onBackToHub && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToHub}
              className="y2k-gel-btn min-h-[48px] px-4 bg-white font-display font-extrabold text-[15px] text-[#140B33] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[3]" />
              <span>Back to Tests</span>
            </button>
            {onPracticeAgain && (
              <button
                type="button"
                onClick={onPracticeAgain}
                className="y2k-gel-btn min-h-[48px] px-4 font-display font-extrabold text-[15px] text-[#140B33] flex items-center gap-2 cursor-pointer"
                style={{ background: 'linear-gradient(90deg, #00E5FF 0%, #00FFA6 100%)' }}
              >
                <RefreshCw className="w-4 h-4 stroke-[3]" />
                <span>Practice Again</span>
              </button>
            )}
          </div>
        )}

        {/* Holographic Victory Score Card */}
        <section className="y2k-holo-frame y2k-prism-move">
          <div className="y2k-window">
            <div
              className="y2k-chrome-bar px-4 py-2.5 flex items-center justify-between"
              style={{ background: 'linear-gradient(90deg, #FF2EA6 0%, #7B2FFF 38%, #00E5FF 72%, #A8FF00 100%)' }}
            >
              <div className="flex items-center gap-1.5 z-10">
                <span className="y2k-orb bg-[#FFF000]" />
                <span className="y2k-orb bg-[#00FFA6]" />
                <span className="y2k-orb bg-[#FF85E4]" />
              </div>
              <span className="font-mono font-bold text-[11px] tracking-widest text-white z-10">
                SCORE // REPORT
              </span>
              <Y2KSparkle color="#FFF000" size={16} />
            </div>

            <div className="p-5 sm:p-6 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Y2KMiniCD size={52} />
                  <div className="min-w-0 flex flex-col gap-1">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="y2k-sticker bg-[#FFF000] px-2.5 py-0.5 font-mono font-bold text-[10px] text-[#140B33]">
                        {modeLabel.toUpperCase()}
                      </span>
                      <span className="y2k-sticker bg-[#FF85E4] px-2.5 py-0.5 font-mono font-bold text-[10px] text-[#140B33] truncate max-w-[220px]">
                        {testTitle}
                      </span>
                    </div>
                    <h1 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-tight text-[#140B33] m-0 truncate">
                      {name}
                    </h1>
                    <p className="font-mono font-bold text-[12px] text-[#261152]/75 m-0">
                      {formatSubmissionTimestamp(submittedAt)}
                    </p>
                  </div>
                </div>

                <div
                  className="rounded-[18px] border-[3px] border-white shadow-[0_6px_0_rgba(20,11,51,0.45)] px-5 py-3 text-center shrink-0 sm:rotate-2"
                  style={{ background: 'linear-gradient(135deg, #00E5FF 0%, #7B2FFF 55%, #FF2EA6 100%)' }}
                >
                  <div className="font-display font-extrabold text-[34px] leading-none text-white tabular-nums">
                    {grading.totalScore}/{grading.maxScore}
                  </div>
                  <div className="mt-1 inline-block rounded-full bg-[#FFF000] px-2.5 py-0.5 font-mono font-bold text-[13px] text-[#140B33] tabular-nums">
                    {grading.percentage.toFixed(1)}%
                  </div>
                </div>
              </div>

              {/* Action buttons: Solution Video + Download PDF */}
              <div className="flex flex-col sm:flex-row gap-3">
                {solutionVideoUrl && (
                  <a
                    href={solutionVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="y2k-gel-btn flex-1 min-h-[56px] px-5 font-display font-extrabold text-[17px] text-white flex items-center justify-center gap-2 no-underline"
                    style={{ background: 'linear-gradient(90deg, #FF2EA6 0%, #FF7A00 55%, #7B2FFF 100%)' }}
                  >
                    <PlayCircle className="w-5 h-5 stroke-[2.8] shrink-0" />
                    <span>{solutionVideoLabel}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloading}
                  className="y2k-gel-btn flex-1 min-h-[56px] px-5 font-display font-extrabold text-[17px] text-[#140B33] flex items-center justify-center gap-2 cursor-pointer"
                  style={{ background: 'linear-gradient(90deg, #00FFA6 0%, #00E5FF 100%)' }}
                >
                  <Download className="w-5 h-5 stroke-[2.8] shrink-0" />
                  <span>{downloading ? 'Preparing PDF...' : 'Download PDF'}</span>
                </button>
              </div>

              {pdfError && (
                <p className="m-0 rounded-[12px] bg-[#FF2EA6] text-white px-4 py-2 font-display font-extrabold text-[14px]">
                  {pdfError}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Status Counts Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="Score counts">
          {([
            ['Correct', 'linear-gradient(135deg, #A8FF00, #00FFA6)', '#140B33'],
            ['Partial', 'linear-gradient(135deg, #FFF000, #FF7A00)', '#140B33'],
            ['Incorrect', 'linear-gradient(135deg, #FF2EA6, #FF4D6D)', '#FFFFFF'],
            ['Unanswered', 'linear-gradient(135deg, #7B2FFF, #00E5FF)', '#FFFFFF'],
          ] as Array<[GradeStatus, string, string]>).map(([label, grad, textColor]) => (
            <div
              key={label}
              className="rounded-[16px] border-[2.5px] border-white shadow-[0_4px_0_rgba(11,6,34,0.5)] px-3.5 py-3 flex flex-col"
              style={{ background: grad, color: textColor }}
            >
              <span className="font-display font-extrabold text-[28px] leading-none tabular-nums">
                {countByStatus(label)}
              </span>
              <span className="font-mono font-bold text-[11px] uppercase tracking-wider mt-1">
                {label}
              </span>
            </div>
          ))}
        </section>

        {/* Question Breakdown — ONLY user answer + correct answer (no explanations!) */}
        <section className="flex flex-col gap-4 pb-8" aria-label="Question breakdown">
          {grading.results.map((result: GradedQuestionResult, idx) => {
            const theme = getY2KTheme(idx);
            return (
              <article key={result.questionId} className="y2k-holo-frame">
                <div className="y2k-window flex flex-col">
                  <div
                    className="y2k-chrome-bar px-4 py-2.5 flex items-center justify-between gap-2"
                    style={{ background: statusGrad(result.status) }}
                  >
                    <span
                      className="font-mono font-bold text-[13px] z-10"
                      style={{ color: result.status === 'Incorrect' ? '#FFFFFF' : '#140B33' }}
                    >
                      Q{String(result.number).padStart(2, '0')} · {result.status.toUpperCase()}
                    </span>
                    <span className="y2k-sticker bg-white px-2.5 py-0.5 font-mono font-bold text-[11px] text-[#140B33] z-10 tabular-nums">
                      {result.earned}/{formatMarksLabel(result.max)}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col gap-3.5">
                    <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] leading-[1.25] text-[#140B33] whitespace-pre-line m-0">
                      {result.prompt}
                    </h2>

                    {result.code && (
                      <div className="y2k-terminal" style={{ borderColor: theme.terminalBorder }}>
                        <pre className="brutal-code-inner w-full p-3.5 m-0 text-[#E9FFF9] whitespace-pre overflow-x-auto bg-transparent">
                          <code>{result.code}</code>
                        </pre>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-[12px] border-[2px] border-[#7B2FFF]/35 bg-[#F4EEFF] px-3.5 py-2.5">
                        <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-[#7B2FFF] block">
                          Your answer
                        </span>
                        <span className="font-mono font-bold text-[15px] text-[#140B33] break-words">
                          {result.submittedDisplay}
                        </span>
                      </div>

                      <div className="rounded-[12px] border-[2px] border-[#00A870]/45 bg-[#E6FFF5] px-3.5 py-2.5">
                        <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-[#00734B] block">
                          Correct answer
                        </span>
                        <span className="font-mono font-bold text-[15px] text-[#140B33] break-words">
                          {result.correctDisplay}
                        </span>
                      </div>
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
