import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Question, RawAnswersMap } from '../../types/quiz';
import { getQuestionCompletion } from '../../utils/grading';
import { Y2KBackdropAccents, Y2KMiniCD, Y2KSparkle, getY2KTheme } from './Y2KDecor';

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
    <main className="y2k-stage w-full px-4 sm:px-6 py-6 sm:py-9 overflow-x-hidden flex-1">
      <Y2KBackdropAccents />

      <div className="relative z-10 mx-auto w-full max-w-[740px] flex flex-col gap-5 text-left">
        <header className="y2k-holo-frame y2k-prism-move">
          <div className="y2k-window">
            <div
              className="y2k-chrome-bar px-4 py-2.5 flex items-center justify-between"
              style={{ background: 'linear-gradient(90deg, #00E5FF 0%, #7B2FFF 50%, #FF2EA6 100%)' }}
            >
              <div className="flex items-center gap-1.5 z-10">
                <span className="y2k-orb bg-[#FF4D6D]" />
                <span className="y2k-orb bg-[#FFF000]" />
                <span className="y2k-orb bg-[#00FFA6]" />
              </div>
              <span className="font-mono font-bold text-[11px] tracking-widest text-white z-10">
                TRACKLIST // REVIEW
              </span>
              <Y2KSparkle color="#FFF000" size={16} />
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Y2KMiniCD size={42} />
                <div className="min-w-0">
                  <p className="font-mono font-bold text-[11px] tracking-wider text-[#7B2FFF] m-0 truncate">
                    {testTitle} · {name}
                  </p>
                  <h1 className="font-display font-extrabold text-[26px] sm:text-[30px] leading-tight text-[#140B33] m-0">
                    Ready to lock in?
                  </h1>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-[14px] border-[2.5px] border-white shadow-[0_4px_0_rgba(20,11,51,0.3)] px-4 py-3 text-white"
                  style={{ background: 'linear-gradient(135deg, #0066FF 0%, #7B2FFF 100%)' }}
                >
                  <span className="font-display font-extrabold text-[28px] leading-none tabular-nums block">
                    {answeredParts}/{totalParts}
                  </span>
                  <span className="font-mono font-bold text-[11px] tracking-wider uppercase">
                    Answered
                  </span>
                </div>
                <div
                  className="rounded-[14px] border-[2.5px] border-white shadow-[0_4px_0_rgba(20,11,51,0.3)] px-4 py-3 text-[#140B33]"
                  style={{
                    background:
                      unansweredParts === 0
                        ? 'linear-gradient(135deg, #A8FF00 0%, #00FFA6 100%)'
                        : 'linear-gradient(135deg, #FFF000 0%, #FF7A00 100%)',
                  }}
                >
                  <span className="font-display font-extrabold text-[28px] leading-none tabular-nums block">
                    {unansweredParts}
                  </span>
                  <span className="font-mono font-bold text-[11px] tracking-wider uppercase">
                    Blank
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {storageError && (
          <div className="rounded-[14px] border-[2px] border-white bg-[#FF2EA6] text-white px-4 py-3 font-display font-extrabold text-[14px]">
            {storageError}
          </div>
        )}

        {invalidItems.length > 0 && (
          <div className="rounded-[14px] border-[2px] border-white bg-[#FF2EA6] text-white px-4 py-3">
            <p className="font-display font-extrabold text-[15px] m-0">
              Fix input format before submitting:
            </p>
            <ul className="m-0 mt-1 pl-5 text-[14px] font-bold">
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
        )}

        <section className="grid grid-cols-4 gap-3" aria-label="Question status grid">
          {completions.map((item, idx) => {
            const theme = getY2KTheme(idx);
            const isDone = item.answeredParts === item.totalParts && !item.hasInvalidFormat;
            return (
              <button
                key={item.questionId}
                type="button"
                onClick={() => onJumpToQuestion(idx)}
                className="rounded-[16px] border-[2.5px] border-white shadow-[0_5px_0_rgba(11,6,34,0.6)] p-2.5 flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{
                  background: item.hasInvalidFormat
                    ? '#FF2EA6'
                    : isDone
                      ? theme.barGradient
                      : 'linear-gradient(180deg, #FFFFFF 0%, #E9EFFC 100%)',
                  color: item.hasInvalidFormat || (isDone && theme.accentText === '#FFFFFF') ? '#FFFFFF' : '#140B33',
                }}
              >
                <span className="font-display font-extrabold text-[22px] leading-none tabular-nums">
                  {String(item.number).padStart(2, '0')}
                </span>
                <span className="font-mono font-bold text-[10px] uppercase tracking-wider">
                  {item.hasInvalidFormat ? 'FIX' : isDone ? 'DONE' : 'OPEN'}
                </span>
              </button>
            );
          })}
        </section>

        {showConfirm ? (
          <section className="y2k-holo-frame y2k-prism-move">
            <div className="y2k-window p-5 flex flex-col gap-4">
              <h2 className="font-display font-extrabold text-[22px] sm:text-[24px] text-[#140B33] m-0">
                Submit now? Official Attempt #1 locks forever.
              </h2>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  className="y2k-gel-btn min-h-[50px] px-5 bg-white font-display font-extrabold text-[16px] text-[#140B33] cursor-pointer"
                >
                  Go back
                </button>
                <button
                  type="button"
                  onClick={onConfirmSubmit}
                  className="y2k-gel-btn min-h-[50px] px-7 font-display font-extrabold text-[17px] text-white flex items-center gap-2 cursor-pointer"
                  style={{ background: 'linear-gradient(90deg, #FF2EA6 0%, #7B2FFF 55%, #0066FF 100%)' }}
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
              className="y2k-gel-btn min-h-[52px] px-5 bg-white font-display font-extrabold text-[17px] text-[#140B33] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              className="y2k-gel-btn min-h-[52px] px-7 font-display font-extrabold text-[18px] text-[#140B33] flex items-center gap-2 cursor-pointer"
              style={{ background: 'linear-gradient(90deg, #A8FF00 0%, #00FFA6 50%, #00E5FF 100%)' }}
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
