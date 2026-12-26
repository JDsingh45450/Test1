import { useState } from 'react';
import { ArrowLeft, Download, PlayCircle, RefreshCw, Search } from 'lucide-react';
import { GradeStatus, GradedQuestionResult, GradingSummary } from '../../types/quiz';
import { formatMarksLabel, formatSubmissionTimestamp } from '../../utils/grading';
import { generateQuizReportPdf, loadLocalPdfFonts } from '../../utils/pdf';
import {
  Y2KBackdropAccents,
  Y2KCloud,
  Y2KCyberBunny,
  Y2KFolderGlyph,
  Y2KHeartMeter,
  Y2KMediaTransport,
  Y2KSegmentedBar,
  Y2KSmileyMascot,
  Y2KSparkle,
  Y2KSpeechTag,
  Y2KWindowControls,
  getY2KTheme,
} from './Y2KDecor';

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

function statusColors(status: GradeStatus): { bar: string; tint: string; text: string } {
  switch (status) {
    case 'Correct':
      return { bar: '#6EF2DF', tint: '#E2FFF9', text: '#2E1065' };
    case 'Partial':
      return { bar: '#FFEA75', tint: '#FFFBEB', text: '#2E1065' };
    case 'Incorrect':
      return { bar: '#FF99D6', tint: '#FFE8F6', text: '#2E1065' };
    case 'Unanswered':
      return { bar: '#D9B8FF', tint: '#F9F0FF', text: '#2E1065' };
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

  const filledHearts = Math.max(
    1,
    Math.min(3, Math.round((grading.percentage / 100) * 3))
  );
  const mascotVariant =
    grading.percentage >= 75
      ? 'starry'
      : grading.percentage >= 40
        ? 'happy'
        : 'tongue';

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
    <main className="y2k-stage w-full px-3 sm:px-6 py-4 sm:py-8 overflow-x-hidden flex-1">
      <Y2KBackdropAccents cloudTint="#FFFFFF" />

      <div className="relative z-10 mx-auto w-full max-w-[740px] flex flex-col gap-4 sm:gap-5 text-left">
        {storageWarning && (
          <div className="y2k-os-window bg-[#FF99D6] text-[#2E1065] px-4 py-3 font-display font-extrabold text-[14px]">
            {storageWarning}
          </div>
        )}

        {/* Retro Address Bar */}
        <div className="y2k-os-window-sm px-2.5 py-2 flex items-center gap-2 bg-white">
          <span className="w-7 h-7 rounded-[6px] border-[2.5px] border-[#5B21B6] bg-[#FF99D6] flex items-center justify-center shrink-0">
            <Search className="w-3.5 h-3.5 stroke-[3] text-[#2E1065]" />
          </span>
          <div className="flex-1 min-w-0 bg-[#F9F0FF] border-[2px] border-[#5B21B6] rounded-[6px] px-2.5 py-1">
            <span className="font-mono font-bold text-[11px] sm:text-[12px] text-[#4A1D96] truncate block">
              C:\GATE2028\DPP_01\score_report.exe
            </span>
          </div>
          <Y2KSparkle size={20} fill="#FFEA75" />
        </div>

        {onBackToHub && (
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={onBackToHub}
              className="y2k-vec-btn min-h-[46px] px-4 bg-white font-display font-extrabold text-[15px] text-[#2E1065] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[3]" />
              <span>Back to Tests</span>
            </button>
            {onPracticeAgain && (
              <button
                type="button"
                onClick={onPracticeAgain}
                className="y2k-vec-btn min-h-[46px] px-4 bg-[#6EF2DF] font-display font-extrabold text-[15px] text-[#2E1065] flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 stroke-[3]" />
                <span>Practice Again</span>
              </button>
            )}
          </div>
        )}

        {/* Crisp Flat Vector Score Report Popup Window */}
        <section className="y2k-os-window">
          <div className="y2k-os-bar bg-[#FF99D6] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Y2KFolderGlyph size={16} color="#6EF2DF" />
              <span className="font-mono font-extrabold text-[12px] tracking-[0.12em] text-[#2E1065] uppercase truncate">
                score_report.exe
              </span>
            </div>
            <Y2KWindowControls />
          </div>
          <div className="y2k-checker h-2.5 border-b-[2.5px] border-[#5B21B6]" aria-hidden="true" />

          <div className="p-4 sm:p-6 flex flex-col gap-5 bg-white">
            {/* Hero Header with Mascots + Clouds + Speech Sticker */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                <div className="relative shrink-0">
                  <Y2KSmileyMascot variant={mascotVariant} size={60} />
                  <Y2KSparkle
                    size={18}
                    fill="#FFEA75"
                    className="absolute -top-2 -right-2"
                  />
                </div>
                <div className="min-w-0 flex-1 flex flex-col items-start gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 w-full">
                    <Y2KSpeechTag bg="#FFEA75" textColor="#2E1065" tail="left">
                      {modeLabel}
                    </Y2KSpeechTag>
                    <Y2KSpeechTag bg="#D9B8FF" textColor="#2E1065" tail="none">
                      {testTitle}
                    </Y2KSpeechTag>
                  </div>
                  <h1 className="font-display font-extrabold text-[24px] sm:text-[31px] leading-tight text-[#2E1065] m-0 break-words w-full">
                    {name}
                  </h1>
                  <p className="font-mono font-bold text-[11px] sm:text-[12px] text-[#5B21B6] m-0">
                    {formatSubmissionTimestamp(submittedAt)}
                  </p>
                </div>
              </div>

              {/* Flat Vector Big Score Sticker (desktop side-right) */}
              <div className="hidden sm:block relative shrink-0 self-center">
                <div className="absolute -top-5 -right-5 opacity-90 pointer-events-none">
                  <Y2KCloud fill="#E2FFF9" size={64} />
                </div>
                <div className="y2k-os-window-sm overflow-hidden bg-[#7CE8FF] rotate-2 relative z-10 min-w-[126px]">
                  <div className="bg-[#5B21B6] text-white text-center font-mono font-extrabold text-[9px] tracking-[0.2em] py-0.5 uppercase">
                    SCORE
                  </div>
                  <div className="px-4 py-2.5 text-center bg-[#7CE8FF]">
                    <div className="font-display font-extrabold text-[34px] leading-none text-[#2E1065] tabular-nums">
                      {grading.totalScore}/{grading.maxScore}
                    </div>
                    <div className="mt-1 inline-block rounded-[6px] border-[2px] border-[#5B21B6] bg-[#FFEA75] px-2 py-0.5 font-mono font-extrabold text-[12px] text-[#2E1065] tabular-nums">
                      {grading.percentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Score Card + Heart Meter + Cyber Bunny balanced row */}
            <div className="sm:hidden flex items-center justify-between gap-3">
              <div className="y2k-os-window-sm overflow-hidden bg-[#7CE8FF] flex-1">
                <div className="bg-[#5B21B6] text-white text-center font-mono font-extrabold text-[9px] tracking-[0.2em] py-0.5 uppercase">
                  SCORE
                </div>
                <div className="px-3 py-2 flex items-center justify-center gap-2.5 bg-[#7CE8FF]">
                  <span className="font-display font-extrabold text-[32px] leading-none text-[#2E1065] tabular-nums">
                    {grading.totalScore}/{grading.maxScore}
                  </span>
                  <span className="rounded-[6px] border-[2px] border-[#5B21B6] bg-[#FFEA75] px-2 py-0.5 font-mono font-extrabold text-[12px] text-[#2E1065] tabular-nums">
                    {grading.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
              <Y2KCyberBunny size={60} className="shrink-0" />
            </div>

            {/* Heart Meter + Segmented Score Progress Bar */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex items-center justify-between sm:justify-start gap-2.5 shrink-0">
                <Y2KHeartMeter
                  filled={filledHearts}
                  total={3}
                  folderColor="#FF99D6"
                  tabColor="#6EF2DF"
                  label="COMPLETE"
                />
                <Y2KCloud fill="#E2FFF9" size={64} className="sm:hidden" />
              </div>
              <div className="flex-1 min-w-0">
                <Y2KSegmentedBar
                  label="SCORE BLOCKS"
                  current={Math.round(grading.totalScore)}
                  total={Math.round(grading.maxScore)}
                  barColor="#D9B8FF"
                  segmentColors={['#6EF2DF', '#7CE8FF', '#FFEA75']}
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
                  className="y2k-vec-btn flex-1 min-h-[54px] px-4 bg-[#FF52B8] font-display font-extrabold text-[16px] sm:text-[17px] text-white flex items-center justify-center gap-2 no-underline"
                >
                  <PlayCircle className="w-5 h-5 stroke-[2.8] shrink-0" />
                  <span>{solutionVideoLabel}</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="y2k-vec-btn flex-1 min-h-[54px] px-4 bg-[#6EF2DF] font-display font-extrabold text-[16px] sm:text-[17px] text-[#2E1065] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-5 h-5 stroke-[2.8] shrink-0" />
                <span>{downloading ? 'Preparing PDF...' : 'Download PDF'}</span>
              </button>
            </div>

            {pdfError && (
              <p className="m-0 y2k-sticker bg-[#FF99D6] text-[#2E1065] px-4 py-2 font-display font-extrabold text-[14px]">
                {pdfError}
              </p>
            )}
          </div>

          <Y2KMediaTransport
            progressPercent={Math.max(8, Math.round(grading.percentage))}
            barColor="#D9B8FF"
            accentColor="#6EF2DF"
            rightLabel="LOCKED"
          />
        </section>

        {/* Flat Pastel Status Counts Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="Score counts">
          {(['Correct', 'Partial', 'Incorrect', 'Unanswered'] as GradeStatus[]).map((label) => {
            const c = statusColors(label);
            return (
              <div key={label} className="y2k-os-window-sm overflow-hidden">
                <div
                  className="border-b-[2.5px] border-[#5B21B6] px-3 py-1 font-mono font-extrabold text-[10px] uppercase tracking-wider text-[#2E1065]"
                  style={{ backgroundColor: c.bar }}
                >
                  {label}
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between" style={{ backgroundColor: c.tint }}>
                  <span className="font-display font-extrabold text-[28px] leading-none text-[#2E1065] tabular-nums">
                    {countByStatus(label)}
                  </span>
                  <Y2KSparkle size={16} fill={c.bar} />
                </div>
              </div>
            );
          })}
        </section>

        {/* Question Breakdown — ONLY user answer + correct answer (no explanations!) */}
        <section className="flex flex-col gap-4 pb-8" aria-label="Question breakdown">
          {grading.results.map((result: GradedQuestionResult, idx) => {
            const theme = getY2KTheme(idx);
            const c = statusColors(result.status);
            return (
              <article key={result.questionId} className="y2k-os-window">
                <div
                  className="y2k-os-bar px-3.5 py-2 flex items-center justify-between gap-2"
                  style={{ backgroundColor: c.bar }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Y2KFolderGlyph size={15} color="#FFFFFF" />
                    <span className="font-mono font-extrabold text-[12px] text-[#2E1065] uppercase tracking-wider truncate">
                      Q{String(result.number).padStart(2, '0')} · {result.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="y2k-sticker bg-white px-2.5 py-0.5 font-mono font-extrabold text-[11px] text-[#2E1065] tabular-nums">
                      {result.earned}/{formatMarksLabel(result.max)}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-3.5 bg-white">
                  <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] leading-[1.25] text-[#2E1065] whitespace-pre-line m-0">
                    {result.prompt}
                  </h2>

                  {result.code && (
                    <div
                      className="y2k-terminal"
                      style={{ boxShadow: `4px 4px 0 0 ${theme.terminalShadow}` }}
                    >
                      <pre className="brutal-code-inner w-full p-3.5 m-0 text-[#E2FFF9] whitespace-pre overflow-x-auto bg-transparent">
                        <code>{result.code}</code>
                      </pre>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="rounded-[10px] border-[2.5px] border-[#5B21B6] bg-[#F9F0FF] px-3.5 py-2.5 shadow-[2.5px_2.5px_0_0_#D9B8FF]">
                      <span className="font-mono font-extrabold text-[10px] uppercase tracking-wider text-[#5B21B6] block">
                        Your answer
                      </span>
                      <span className="font-mono font-extrabold text-[15px] text-[#2E1065] break-words">
                        {result.submittedDisplay}
                      </span>
                    </div>

                    <div className="rounded-[10px] border-[2.5px] border-[#5B21B6] bg-[#E2FFF9] px-3.5 py-2.5 shadow-[2.5px_2.5px_0_0_#6EF2DF]">
                      <span className="font-mono font-extrabold text-[10px] uppercase tracking-wider text-[#4A1D96] block">
                        Correct answer
                      </span>
                      <span className="font-mono font-extrabold text-[15px] text-[#2E1065] break-words">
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
