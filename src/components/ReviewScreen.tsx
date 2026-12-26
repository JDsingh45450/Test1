import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Question, RawAnswersMap } from '../types/quiz';
import { getQuestionCompletion } from '../utils/grading';
import {
  BrutalBackdropShapes,
  BrutalRobotMascot,
  BrutalStickerBurst,
} from './brutal/BrutalDecor';

interface ReviewScreenProps {
  name: string;
  questions: Question[];
  rawAnswers: RawAnswersMap;
  storageError?: string;
  onJumpToQuestion: (index: number) => void;
  onBackToLast: () => void;
  onConfirmSubmit: () => void;
}

export function ReviewScreen({
  name,
  questions,
  rawAnswers,
  storageError,
  onJumpToQuestion,
  onBackToLast,
  onConfirmSubmit,
}: ReviewScreenProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const completions = questions.map((q) => getQuestionCompletion(q, rawAnswers));
  const totalParts = completions.reduce((sum, c) => sum + c.totalParts, 0);
  const answeredParts = completions.reduce((sum, c) => sum + c.answeredParts, 0);
  const unansweredParts = totalParts - answeredParts;
  const invalidItems = completions.filter((c) => c.hasInvalidFormat);

  return (
    <main className="brutal-canvas min-h-screen w-full px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden relative">
      <BrutalBackdropShapes />
      <div className="relative z-10 mx-auto w-full max-w-[720px] flex flex-col gap-6 text-left">
        {/* Bold poster header */}
        <header className="brutal-pop-in brutal-card bg-[#FFFCF7] overflow-visible relative">
          <BrutalStickerBurst bg="#7A9A6B" textColor="#181615" size={60} className="hidden sm:flex absolute -top-5 -right-3 z-20">
            CHECK
          </BrutalStickerBurst>
          <div className="h-3.5 w-full rounded-t-[10px] brutal-stripes-cerulean brutal-stripe-move border-b-[3.5px] border-[#181615]" aria-hidden="true" />
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3.5">
              <BrutalRobotMascot size={58} className="brutal-float-a" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <p className="font-mono font-extrabold text-[12px] tracking-wider uppercase text-[#2E7D9A] m-0 truncate">
                  {name}
                </p>
                <h1 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-[1.08] tracking-tight text-[#181615] m-0">
                  Review your answers
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#164452] border-[3px] border-[#181615] rounded-[12px] shadow-[3px_3px_0_0_#181615] px-4 py-3 flex flex-col text-[#FFFCF7]">
                <span className="font-display font-extrabold text-[26px] leading-none tabular-nums">
                  {answeredParts}/{totalParts}
                </span>
                <span className="font-sans font-bold text-[13px] opacity-90 mt-1">
                  Answered parts
                </span>
              </div>
              <div
                className={`border-[3px] border-[#181615] rounded-[12px] shadow-[3px_3px_0_0_#181615] px-4 py-3 flex flex-col text-[#181615] ${
                  unansweredParts === 0 ? 'bg-[#7A9A6B]' : 'bg-[#E8A87C]'
                }`}
              >
                <span className="font-display font-extrabold text-[26px] leading-none tabular-nums">
                  {unansweredParts}
                </span>
                <span className="font-sans font-bold text-[13px] mt-1">
                  Unanswered {unansweredParts === 1 ? 'part' : 'parts'}
                </span>
              </div>
            </div>
          </div>
        </header>

        {storageError && (
          <div
            role="alert"
            className="brutal-card-sm w-full bg-[#B83227] p-4 text-[15px] font-extrabold text-[#FFFCF7]"
          >
            {storageError}
          </div>
        )}

        {invalidItems.length > 0 && (
          <div
            role="alert"
            className="brutal-card-sm w-full bg-[#B83227] p-4 flex flex-col gap-2"
          >
            <p className="font-display font-extrabold text-[16px] text-white m-0">
              Check input format before submitting:
            </p>
            <ul className="m-0 pl-5 text-[15px] font-bold text-white flex flex-col gap-1">
              {invalidItems.map((item) => (
                <li key={item.questionId}>
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion(item.number - 1)}
                    className="underline cursor-pointer text-left"
                  >
                    Q{item.number}: {item.invalidMessage}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Mechanical keycap grid 1..19 */}
        <section aria-label="Question status list">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {completions.map((item, idx) => {
              const isPartial = item.answeredParts > 0 && item.answeredParts < item.totalParts;
              const isDone = item.answeredParts === item.totalParts && !item.hasInvalidFormat;
              const statusLabel = item.hasInvalidFormat
                ? 'Fix'
                : item.totalParts > 1
                  ? `${item.answeredParts}/${item.totalParts}`
                  : isDone
                    ? 'Done'
                    : 'Blank';

              const bgClass = item.hasInvalidFormat
                ? 'bg-[#B83227] text-[#FFFCF7]'
                : isDone
                  ? 'bg-[#7A9A6B] text-[#181615]'
                  : isPartial
                    ? 'bg-[#DFA026] text-[#181615]'
                    : 'bg-[#FFFCF7] text-[#181615]';

              return (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => onJumpToQuestion(idx)}
                  className={`brutal-btn brutal-focus min-h-[68px] p-0 overflow-hidden flex flex-col items-stretch justify-between cursor-pointer ${bgClass}`}
                >
                  <span className="flex-1 flex items-center justify-center font-display font-extrabold text-[22px] text-[#161616] tabular-nums pt-1">
                    {item.number}
                  </span>
                  <span className="w-full bg-[#161616] text-[#FFF8E8] py-0.5 font-sans font-bold text-[12px] text-center tabular-nums">
                    {statusLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Confirmation Panel */}
        {showConfirm ? (
          <section
            role="dialog"
            aria-modal="false"
            aria-labelledby="submit-confirm-title"
            className="brutal-card bg-[#DFD4C2] overflow-hidden"
          >
            <div className="h-3.5 w-full brutal-stripes-orange brutal-stripe-move border-b-[3.5px] border-[#181615]" aria-hidden="true" />
            <div className="p-5 sm:p-6 flex flex-col gap-4">
              <h2
                id="submit-confirm-title"
                className="font-display font-extrabold text-[24px] sm:text-[26px] leading-[1.2] text-[#181615] m-0"
              >
                Submit now? You won&apos;t be able to change your answers.
              </h2>
              {unansweredParts > 0 && (
                <p className="font-sans font-bold text-[15px] text-[#4A443F] m-0">
                  You still have {unansweredParts} unanswered {unansweredParts === 1 ? 'part' : 'parts'}. Blank answers earn zero.
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  className="brutal-btn brutal-focus min-h-[54px] px-6 bg-[#FFFCF7] text-[#181615] font-display font-extrabold text-[18px] cursor-pointer"
                >
                  Go back
                </button>
                <button
                  type="button"
                  onClick={onConfirmSubmit}
                  className="brutal-btn brutal-focus min-h-[54px] px-8 bg-[#C85A32] text-[#FFFCF7] font-display font-extrabold text-[19px] flex items-center gap-2 cursor-pointer"
                >
                  <span>Submit</span>
                  <Send className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex items-center justify-between gap-4 pt-2 pb-6">
            <button
              type="button"
              onClick={onBackToLast}
              className="brutal-btn brutal-focus min-h-[54px] px-6 bg-[#FFFCF7] text-[#181615] font-display font-extrabold text-[18px] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              className="brutal-btn brutal-focus min-h-[54px] px-8 bg-[#1E5641] text-[#FFFCF7] font-display font-extrabold text-[19px] flex items-center gap-2 cursor-pointer"
            >
              <span>Submit</span>
              <Send className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
