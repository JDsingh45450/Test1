import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Question, RawAnswersMap } from '../../types/quiz';
import { getQuestionCompletion } from '../../utils/grading';
import {
  NewsBarcode,
  NewsEditorMascot,
  NewsMasthead,
  NewsOrnamentRule,
  NewsRegistrationMarks,
} from './NewspaperDecor';

interface NewspaperReviewScreenProps {
  name: string;
  testTitle: string;
  questions: Question[];
  rawAnswers: RawAnswersMap;
  storageError?: string;
  onJumpToQuestion: (index: number) => void;
  onBackToLast: () => void;
  onConfirmSubmit: () => void;
}

export function NewspaperReviewScreen({
  name,
  testTitle,
  questions,
  rawAnswers,
  storageError,
  onJumpToQuestion,
  onBackToLast,
  onConfirmSubmit,
}: NewspaperReviewScreenProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const completions = questions.map((q) => getQuestionCompletion(q, rawAnswers));
  const totalParts = completions.reduce((sum, c) => sum + c.totalParts, 0);
  const answeredParts = completions.reduce((sum, c) => sum + c.answeredParts, 0);
  const unansweredParts = totalParts - answeredParts;
  const invalidItems = completions.filter((c) => c.hasInvalidFormat);

  return (
    <main className="news-stage w-full flex-1 px-3 sm:px-6 py-4 sm:py-8 overflow-x-hidden">
      <div className="mx-auto w-full max-w-[820px] flex flex-col gap-5 text-left">
        <NewsMasthead
          testTitle={testTitle}
          rightTop="PROOF SHEET"
          rightBottom="BEFORE PRESS"
          leftTop="COPY DESK"
          leftBottom="FINAL CHECK"
          datelineRight="TYPESETTING REVIEW"
        />

        <NewsRegistrationMarks>
          <section className="news-box-thick bg-[#FFFFFF] overflow-hidden">
            <div className="news-hatch h-3 border-b-[2px] border-[#000000]" aria-hidden="true" />
            <div className="p-4 sm:p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-[2px] border-[#000000] pb-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <NewsEditorMascot variant="editor" size={64} className="shrink-0" />
                  <div className="min-w-0">
                    <span className="news-font-wire font-extrabold text-[10px] tracking-[0.14em] uppercase bg-[#000000] text-[#FFFFFF] px-2 py-0.5 inline-block mb-1">
                      EDITOR&apos;S PROOF
                    </span>
                    <h1 className="news-font-headline font-black text-[24px] sm:text-[30px] leading-tight m-0 text-[#000000]">
                      Ready to print, {name}?
                    </h1>
                  </div>
                </div>
                <NewsBarcode code="PROOF-CF1-2028" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="border-[2.5px] border-[#000000] bg-[#000000] text-[#FFFFFF] p-4 flex flex-col gap-1">
                  <span className="news-font-wire font-extrabold text-[10px] tracking-[0.16em] uppercase">
                    COLUMNS SET
                  </span>
                  <span className="news-font-headline font-black text-[34px] leading-none tabular-nums">
                    {answeredParts}/{totalParts}
                  </span>
                </div>

                <div
                  className={`border-[2.5px] border-[#000000] p-4 flex flex-col gap-1 ${
                    unansweredParts === 0 ? 'bg-[#FFFFFF]' : 'news-halftone'
                  }`}
                >
                  <span className="news-font-wire font-extrabold text-[10px] tracking-[0.16em] uppercase bg-[#FFFFFF] w-fit px-1">
                    BLANK
                  </span>
                  <span className="news-font-headline font-black text-[34px] leading-none tabular-nums bg-[#FFFFFF] w-fit px-1">
                    {unansweredParts}
                  </span>
                </div>
              </div>

              {storageError && (
                <div className="bg-[#000000] text-[#FFFFFF] px-4 py-3 news-font-wire font-bold text-[12px] uppercase">
                  STOP PRESS: {storageError}
                </div>
              )}

              {invalidItems.length > 0 && (
                <div className="border-[2px] border-dashed border-[#000000] p-3.5 bg-[#FFFFFF]">
                  <p className="news-font-wire font-extrabold text-[11px] uppercase tracking-wider m-0">
                    CORRECTIONS NEEDED BEFORE PRESS:
                  </p>
                  <ul className="m-0 mt-1.5 pl-5 news-font-body text-[13px]">
                    {invalidItems.map((item) => (
                      <li key={item.questionId}>
                        <button
                          type="button"
                          onClick={() => onJumpToQuestion(item.number - 1)}
                          className="underline font-bold cursor-pointer"
                        >
                          Page {item.number}: {item.invalidMessage}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <NewsOrnamentRule label="INDEX OF PAGES" />

              <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Question status grid">
                {completions.map((item, idx) => {
                  const isDone = item.answeredParts === item.totalParts && !item.hasInvalidFormat;
                  return (
                    <button
                      key={item.questionId}
                      type="button"
                      onClick={() => onJumpToQuestion(idx)}
                      className={`p-3 border-[2px] border-[#000000] flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5 ${
                        item.hasInvalidFormat
                          ? 'news-hatch text-[#000000]'
                          : isDone
                            ? 'bg-[#000000] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#000000]'
                      }`}
                    >
                      <span
                        className={`news-font-headline font-black text-[22px] leading-none tabular-nums ${
                          item.hasInvalidFormat ? 'bg-[#FFFFFF] px-1' : ''
                        }`}
                      >
                        {String(item.number).padStart(2, '0')}
                      </span>
                      <span
                        className={`news-font-wire font-extrabold text-[9px] tracking-[0.14em] uppercase ${
                          item.hasInvalidFormat ? 'bg-[#FFFFFF] px-1' : ''
                        }`}
                      >
                        {item.hasInvalidFormat ? 'FIX' : isDone ? 'SET' : 'OPEN'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </NewsRegistrationMarks>

        {showConfirm ? (
          <section className="news-box-thick bg-[#FFFFFF] p-5 flex flex-col gap-4 border-[3px] border-dashed border-[#000000]">
            <div className="flex items-center gap-3.5">
              <NewsEditorMascot variant="newsboy" size={62} className="shrink-0" />
              <h2 className="news-font-headline font-black text-[22px] sm:text-[26px] leading-tight m-0 text-[#000000]">
                Go to press? Official Attempt #1 locks permanently.
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="news-btn min-h-[48px] px-5 news-font-headline font-black text-[15px] uppercase cursor-pointer"
              >
                Hold Press
              </button>
              <button
                type="button"
                onClick={onConfirmSubmit}
                className="news-btn-ink min-h-[48px] px-7 news-font-headline font-black text-[16px] uppercase flex items-center gap-2 cursor-pointer"
              >
                <span>Print Final</span>
                <Send className="w-4 h-4 stroke-[2.8]" />
              </button>
            </div>
          </section>
        ) : (
          <div className="flex items-center justify-between gap-3 pb-8">
            <button
              type="button"
              onClick={onBackToLast}
              className="news-btn min-h-[50px] px-5 news-font-headline font-black text-[16px] uppercase flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4.5 h-4.5 stroke-[3]" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              className="news-btn-ink min-h-[50px] px-7 news-font-headline font-black text-[16px] uppercase flex items-center gap-2 cursor-pointer"
            >
              <span>Submit Edition</span>
              <Send className="w-4 h-4 stroke-[2.8]" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
