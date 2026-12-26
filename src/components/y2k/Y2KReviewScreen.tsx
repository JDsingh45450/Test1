import { useState } from 'react';
import { ArrowLeft, Search, Send } from 'lucide-react';
import { Question, RawAnswersMap } from '../../types/quiz';
import { getQuestionCompletion } from '../../utils/grading';
import {
  Y2KBackdropAccents,
  Y2KClockBox,
  Y2KCyberBunny,
  Y2KEnvelopeIcon,
  Y2KFileIcon,
  Y2KFolderGlyph,
  Y2KHeartMeter,
  Y2KSparkle,
  Y2KSpeechTag,
  Y2KWindowControls,
  getY2KTheme,
} from './Y2KDecor';

interface Y2KReviewScreenProps {
  name: string;
  testTitle: string;
  questions: Question[];
  rawAnswers: RawAnswersMap;
  storageError?: string;
  onJumpToQuestion: (index: number) => void;
  onBackToLast: () => void;
  onConfirmSubmit: () => void;
}

export function Y2KReviewScreen({
  name,
  testTitle,
  questions,
  rawAnswers,
  storageError,
  onJumpToQuestion,
  onBackToLast,
  onConfirmSubmit,
}: Y2KReviewScreenProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const completions = questions.map((q) => getQuestionCompletion(q, rawAnswers));
  const totalParts = completions.reduce((sum, c) => sum + c.totalParts, 0);
  const answeredParts = completions.reduce((sum, c) => sum + c.answeredParts, 0);
  const unansweredParts = totalParts - answeredParts;
  const invalidItems = completions.filter((c) => c.hasInvalidFormat);

  return (
    <main className="y2k-stage w-full px-3 sm:px-6 py-4 sm:py-8 overflow-x-hidden flex-1">
      <Y2KBackdropAccents cloudTint="#E2FFF9" />

      <div className="relative z-10 mx-auto w-full max-w-[740px] flex flex-col gap-4 sm:gap-5 text-left">
        {/* Retro Address Bar */}
        <div className="y2k-os-window-sm px-2.5 py-2 flex items-center gap-2 bg-white">
          <span className="w-7 h-7 rounded-[6px] border-[2.5px] border-[#5B21B6] bg-[#7CE8FF] flex items-center justify-center shrink-0">
            <Search className="w-3.5 h-3.5 stroke-[3] text-[#2E1065]" />
          </span>
          <div className="flex-1 min-w-0 bg-[#F9F0FF] border-[2px] border-[#5B21B6] rounded-[6px] px-2.5 py-1">
            <span className="font-mono font-bold text-[11px] sm:text-[12px] text-[#4A1D96] truncate block">
              C:\GATE2028\DPP_01\tracklist_review.exe
            </span>
          </div>
          <Y2KSparkle size={20} fill="#FF99D6" />
        </div>

        {/* Review Summary Popup Window */}
        <header className="y2k-os-window">
          <div className="y2k-os-bar bg-[#D9B8FF] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Y2KFolderGlyph size={16} color="#FFEA75" />
              <span className="font-mono font-extrabold text-[12px] tracking-[0.12em] text-[#2E1065] uppercase">
                review_folder.exe
              </span>
            </div>
            <Y2KWindowControls />
          </div>
          <div className="y2k-checker h-2 border-b-[2.5px] border-[#5B21B6]" aria-hidden="true" />

          <div className="p-4 sm:p-5 flex flex-col gap-4 bg-white">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <Y2KEnvelopeIcon size={48} tint="#FF99D6" />
                <div className="min-w-0">
                  <Y2KSpeechTag bg="#6EF2DF" textColor="#2E1065" tail="none" className="mb-1">
                    {testTitle}
                  </Y2KSpeechTag>
                  <h1 className="font-display font-extrabold text-[24px] sm:text-[28px] leading-tight text-[#2E1065] m-0">
                    Ready to lock in, {name}?
                  </h1>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 shrink-0">
                <Y2KFileIcon size={38} />
                <Y2KClockBox size={50} faceColor="#E2FFF9" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="y2k-os-window-sm overflow-hidden flex flex-col">
                <div className="bg-[#6EF2DF] border-b-[2.5px] border-[#5B21B6] px-3 py-1 font-mono font-extrabold text-[10px] tracking-wider text-[#2E1065] uppercase">
                  ANSWERED
                </div>
                <div className="flex-1 px-3.5 py-3 flex items-center justify-between bg-[#E2FFF9]">
                  <span className="font-display font-extrabold text-[28px] leading-none text-[#2E1065] tabular-nums">
                    {answeredParts}/{totalParts}
                  </span>
                  <Y2KSparkle size={20} fill="#FFFFFF" />
                </div>
              </div>

              <div className="y2k-os-window-sm overflow-hidden flex flex-col">
                <div
                  className="border-b-[2.5px] border-[#5B21B6] px-3 py-1 font-mono font-extrabold text-[10px] tracking-wider text-[#2E1065] uppercase"
                  style={{ backgroundColor: unansweredParts === 0 ? '#FFEA75' : '#FF99D6' }}
                >
                  BLANK
                </div>
                <div
                  className="flex-1 px-3.5 py-3 flex items-center justify-between"
                  style={{ backgroundColor: unansweredParts === 0 ? '#FFFBEB' : '#FFE8F6' }}
                >
                  <span className="font-display font-extrabold text-[28px] leading-none text-[#2E1065] tabular-nums">
                    {unansweredParts}
                  </span>
                  <Y2KSparkle
                    size={20}
                    fill={unansweredParts === 0 ? '#FFEA75' : '#FF99D6'}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <Y2KHeartMeter
                filled={unansweredParts === 0 ? 3 : Math.max(1, 3 - Math.ceil(unansweredParts / 3))}
                total={3}
                folderColor="#D9B8FF"
                tabColor="#6EF2DF"
                label="PROGRESS"
              />
              <Y2KCyberBunny size={46} />
            </div>
          </div>
        </header>

        {storageError && (
          <div className="y2k-os-window bg-[#FF99D6] text-[#2E1065] px-4 py-3 font-display font-extrabold text-[14px]">
            {storageError}
          </div>
        )}

        {invalidItems.length > 0 && (
          <div className="y2k-os-window overflow-hidden">
            <div className="y2k-os-bar bg-[#FF52B8] px-3.5 py-2 flex items-center justify-between">
              <span className="font-mono font-extrabold text-[11px] tracking-wider text-white uppercase">
                FORMAT_CHECK.EXE
              </span>
              <Y2KWindowControls showAll={false} />
            </div>
            <div className="bg-[#FFE8F6] px-4 py-3">
              <p className="font-display font-extrabold text-[15px] text-[#2E1065] m-0">
                Fix input format before submitting:
              </p>
              <ul className="m-0 mt-1.5 pl-5 text-[14px] font-bold text-[#4A1D96]">
                {invalidItems.map((item) => (
                  <li key={item.questionId}>
                    <button
                      type="button"
                      onClick={() => onJumpToQuestion(item.number - 1)}
                      className="underline cursor-pointer"
                    >
                      Q{item.number}: {item.invalidMessage}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Folder Grid for Q01..Q08 */}
        <section className="y2k-os-window">
          <div className="y2k-os-bar bg-[#7CE8FF] px-3.5 py-2 flex items-center justify-between">
            <span className="font-mono font-extrabold text-[11px] tracking-[0.12em] text-[#2E1065] uppercase">
              MY_FILES ({questions.length})
            </span>
            <Y2KWindowControls />
          </div>
          <div className="p-3.5 sm:p-5 grid grid-cols-4 gap-2.5 sm:gap-3.5 bg-white" aria-label="Question status grid">
            {completions.map((item, idx) => {
              const theme = getY2KTheme(idx);
              const isDone = item.answeredParts === item.totalParts && !item.hasInvalidFormat;
              const tileBg = item.hasInvalidFormat
                ? '#FF52B8'
                : isDone
                  ? theme.barColor
                  : '#F9F0FF';
              const textColor =
                item.hasInvalidFormat || (isDone && theme.barTextColor === '#FFFFFF')
                  ? '#FFFFFF'
                  : '#2E1065';
              return (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => onJumpToQuestion(idx)}
                  className="y2k-vec-btn py-2.5 px-1.5 flex flex-col items-center gap-1 cursor-pointer"
                  style={{ backgroundColor: tileBg, color: textColor }}
                >
                  <Y2KFolderGlyph
                    size={24}
                    color={item.hasInvalidFormat ? '#FFEA75' : isDone ? '#FFFFFF' : '#D9B8FF'}
                  />
                  <span className="font-display font-extrabold text-[18px] leading-none tabular-nums">
                    {String(item.number).padStart(2, '0')}
                  </span>
                  <span className="font-mono font-extrabold text-[9px] uppercase tracking-wider">
                    {item.hasInvalidFormat ? 'FIX' : isDone ? 'DONE' : 'OPEN'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {showConfirm ? (
          <section className="y2k-os-window">
            <div className="y2k-os-bar bg-[#FF99D6] px-3.5 py-2 flex items-center justify-between">
              <span className="font-mono font-extrabold text-[11px] tracking-[0.14em] text-[#2E1065] uppercase">
                SUBMIT.EXE
              </span>
              <Y2KWindowControls showAll={false} />
            </div>
            <div className="p-5 flex flex-col gap-4 bg-white">
              <div className="flex items-center gap-3.5">
                <Y2KCyberBunny size={58} />
                <h2 className="font-display font-extrabold text-[21px] sm:text-[24px] leading-tight text-[#2E1065] m-0">
                  Submit now? Official Attempt #1 locks forever.
                </h2>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  className="y2k-vec-btn min-h-[50px] px-5 bg-white font-display font-extrabold text-[16px] text-[#2E1065] cursor-pointer"
                >
                  Go back
                </button>
                <button
                  type="button"
                  onClick={onConfirmSubmit}
                  className="y2k-vec-btn min-h-[50px] px-7 bg-[#FF52B8] font-display font-extrabold text-[17px] text-white flex items-center gap-2 cursor-pointer"
                >
                  <span>Submit</span>
                  <Send className="w-4 h-4 stroke-[2.8]" />
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex items-center justify-between gap-3 pt-1 pb-6">
            <button
              type="button"
              onClick={onBackToLast}
              className="y2k-vec-btn min-h-[52px] px-5 bg-white font-display font-extrabold text-[17px] text-[#2E1065] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              className="y2k-vec-btn min-h-[52px] px-7 bg-[#6EF2DF] font-display font-extrabold text-[18px] text-[#2E1065] flex items-center gap-2 cursor-pointer"
            >
              <span>Submit</span>
              <Send className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
