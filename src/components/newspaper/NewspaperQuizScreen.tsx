import { ArrowLeft, ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { Question, RawAnswerValue } from '../../types/quiz';
import { formatMarksLabel, validateFillInput } from '../../utils/grading';
import {
  NewsBarcode,
  NewsCoffeeCup,
  NewsEditorMascot,
  NewsGlobeWire,
  NewsManicule,
  NewsMasthead,
  NewsMegaphone,
  NewsOrnamentRule,
  NewsPressSeal,
  NewsRegistrationMarks,
  NewsTypewriterIcon,
  getNewsPageTheme,
} from './NewspaperDecor';

interface NewspaperQuizScreenProps {
  testTitle: string;
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  slideDirection: 'next' | 'prev';
  rawAnswer: RawAnswerValue | undefined;
  storageError?: string;
  onChangeAnswer: (questionId: string, value: RawAnswerValue) => void;
  onBack: () => void;
  onNext: () => void;
}

export function NewspaperQuizScreen({
  testTitle,
  question,
  questionIndex,
  totalQuestions,
  slideDirection,
  rawAnswer,
  storageError,
  onChangeAnswer,
  onBack,
  onNext,
}: NewspaperQuizScreenProps) {
  const theme = getNewsPageTheme(questionIndex);
  const isFirstQuestion = questionIndex === 0;
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const stringVal = typeof rawAnswer === 'string' ? rawAnswer : '';

  const fillValidation =
    question.kind === 'fill_in'
      ? validateFillInput(stringVal, question.inputType)
      : null;
  const fillError =
    fillValidation && !fillValidation.empty && !fillValidation.valid
      ? fillValidation.error
      : undefined;

  const handleEnterOnFill = () => {
    if (question.kind === 'fill_in') {
      const check = validateFillInput(stringVal, question.inputType);
      if (!check.valid) return;
      onNext();
    }
  };

  const ribbonClass =
    theme.ribbonStyle === 'hatch'
      ? 'news-hatch'
      : theme.ribbonStyle === 'halftone'
        ? 'news-halftone-dense'
        : theme.ribbonStyle === 'cross'
          ? 'news-hatch-cross'
          : 'news-double-rule';

  const codeLines = question.code ? question.code.split('\n') : [];
  const slideAnim = slideDirection === 'next' ? 'animate-slide-next' : 'animate-slide-prev';

  return (
    <main className="news-stage w-full flex-1 px-3 sm:px-6 py-4 sm:py-7 overflow-x-hidden">
      <div className="mx-auto w-full max-w-[820px] flex flex-col gap-4 sm:gap-5 text-left">
        {/* Authentic Broadsheet Masthead */}
        <NewsMasthead
          testTitle={testTitle}
          rightTop={`${theme.pageLabel}/${String(totalQuestions).padStart(2, '0')}`}
          rightBottom={theme.editionStamp}
          leftTop="NO HINTS"
          leftBottom={formatMarksLabel(question.marks).toUpperCase()}
          datelineRight={theme.sectionName}
        />

        {/* Print-Run Progress Bar */}
        <div className="news-box-flat bg-[#FFFFFF] px-3 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <NewsGlobeWire size={24} className="news-spin-slow hidden sm:block" />
            <span className="news-font-wire font-extrabold text-[10px] sm:text-[11px] tracking-[0.12em] uppercase">
              PRESS RUN
            </span>
          </div>

          <div className="flex-1 flex items-center gap-1" role="progressbar" aria-valuenow={question.number} aria-valuemin={1} aria-valuemax={totalQuestions} aria-label={`Question ${question.number} of ${totalQuestions}`}>
            {Array.from({ length: totalQuestions }).map((_, i) => {
              const filled = i < question.number;
              return (
                <span
                  key={i}
                  className={`h-3 flex-1 border-[1.5px] border-[#000000] block ${
                    filled ? 'bg-[#000000]' : 'bg-[#FFFFFF]'
                  }`}
                />
              );
            })}
          </div>

          <span className="news-font-wire font-extrabold text-[11px] tabular-nums shrink-0 bg-[#000000] text-[#FFFFFF] px-2 py-0.5">
            {question.number}/{totalQuestions}
          </span>
        </div>

        {storageError && (
          <div
            role="alert"
            className="news-box bg-[#000000] text-[#FFFFFF] px-4 py-3 news-font-wire font-bold text-[12px] tracking-wide uppercase"
          >
            STOP PRESS: {storageError}
          </div>
        )}

        {/* Main Broadsheet Front-Page Article Card */}
        <div
          id="news-page-section"
          key={question.id}
          className={`${slideAnim} scroll-mt-3 sm:scroll-mt-4`}
        >
          <NewsRegistrationMarks>
            <article className="news-box-thick bg-[#FFFFFF] overflow-hidden">
              {/* Engraved Graphic Ribbon */}
              <div
                className={`w-full border-b-[2px] border-[#000000] ${
                  theme.ribbonStyle === 'double' ? 'py-1 px-2 bg-[#FFFFFF]' : 'h-3.5'
                }`}
                aria-hidden="true"
              >
                {theme.ribbonStyle === 'double' ? (
                  <div className="news-double-rule" />
                ) : (
                  <div className={`w-full h-full ${ribbonClass}`} />
                )}
              </div>

              {/* Section Flag & Dateline */}
              <div className="px-4 sm:px-6 pt-3 pb-2.5 border-b-[2px] border-[#000000] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="bg-[#000000] text-[#FFFFFF] news-font-wire font-extrabold text-[10px] tracking-[0.14em] uppercase px-2 py-1 shrink-0">
                    {theme.pageLabel}
                  </span>
                  <span className="news-font-headline font-bold italic text-[14.5px] sm:text-[16.5px] tracking-wide uppercase truncate">
                    {theme.sectionName}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="border-[1.5px] border-[#000000] px-2 py-0.5 news-font-wire font-extrabold text-[10px] tracking-[0.1em] uppercase">
                    {formatMarksLabel(question.marks)}
                  </span>
                  <span className="border-[1.5px] border-[#000000] px-2 py-0.5 news-font-wire font-extrabold text-[10px] tracking-[0.1em] uppercase news-halftone">
                    <span className="bg-[#FFFFFF] px-1">
                      {question.kind === 'fill_in' ? 'WRITE-IN' : 'BALLOT'}
                    </span>
                  </span>
                </div>
              </div>

              {/* Broadsheet Editorial Header with Woodcut Mascot & Seal */}
              <div className="p-4 sm:p-6 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-[96px_minmax(0,1fr)_auto] items-start gap-4 border-b-[2px] border-[#000000] pb-5">
                  {/* Woodcut Mascot Portrait Column */}
                  <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 sm:border-r-[1.5px] sm:border-[#000000] sm:pr-4 shrink-0">
                    <NewsEditorMascot variant={theme.mascot} size={74} className="shrink-0" />
                    <div className="flex flex-col sm:items-center text-left sm:text-center gap-1">
                      <span className="w-fit news-font-wire font-extrabold text-[8.5px] tracking-[0.12em] uppercase bg-[#000000] text-[#FFFFFF] px-1.5 py-0.5 leading-none">
                        {theme.mascotCaption}
                      </span>
                      <span className="news-font-body italic text-[10px] sm:hidden text-[#000000]">
                        {theme.dateline}
                      </span>
                    </div>
                  </div>

                  {/* Headline + Subdeck */}
                  <div className="min-w-0 flex flex-col gap-2">
                    <span className="hidden sm:inline-block news-font-wire font-bold text-[9.5px] tracking-[0.16em] uppercase border-b border-[#000000] pb-1 w-fit">
                      {theme.dateline}
                    </span>
                    <h1 className="news-font-headline font-black text-[23px] sm:text-[29px] leading-[1.15] tracking-tight text-[#000000] m-0">
                      {question.prompt}
                    </h1>
                    <p className="news-font-body italic text-[13px] sm:text-[14px] leading-[1.45] text-[#000000] m-0 flex items-center gap-2">
                      <NewsManicule size={22} className="shrink-0" />
                      <span>{question.instruction}</span>
                    </p>
                  </div>

                  {/* Ink Stamp Seal (desktop) */}
                  <div className="hidden sm:flex items-center justify-center shrink-0 pt-1">
                    <NewsPressSeal
                      topText="EXTRA!"
                      centerTop={`Q${String(question.number).padStart(2, '0')}`}
                      centerBottom="1 MARK"
                      size={80}
                      className="rotate-[6deg]"
                    />
                  </div>
                </div>

                {/* Teletype Code Dispatch Column */}
                {question.code && (
                  <section className="border-[2.5px] border-[#000000] bg-[#FFFFFF] shadow-[4px_4px_0_0_#000000]">
                    <div className="bg-[#000000] text-[#FFFFFF] px-3.5 py-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-2 h-2 bg-[#FFFFFF]" aria-hidden="true" />
                        <span className="news-font-wire font-extrabold text-[11px] tracking-[0.14em] uppercase">
                          {theme.dispatchFile}
                        </span>
                      </div>
                      <span className="news-font-wire font-bold text-[9.5px] tracking-[0.14em] uppercase border border-[#FFFFFF] px-1.5 py-0.5">
                        WIRE COPY · C
                      </span>
                    </div>

                    <div className="overflow-x-auto bg-[#FFFFFF] py-3">
                      <table className="w-full border-collapse news-font-wire text-[13px] sm:text-[14.5px] leading-[1.6] text-[#000000]">
                        <tbody>
                          {codeLines.map((line, i) => (
                            <tr key={i}>
                              <td
                                className="select-none text-right pr-3 pl-3 border-r-[1.5px] border-[#000000] font-bold w-[42px] align-top tabular-nums"
                                aria-hidden="true"
                              >
                                {String(i + 1).padStart(2, '0')}
                              </td>
                              <td className="pl-3.5 pr-4 whitespace-pre font-semibold">
                                {line || ' '}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                <NewsOrnamentRule label={question.kind === 'fill_in' ? 'TELEGRAPH ENTRY' : 'MARK YOUR BALLOT'} />

                {/* Answer Controls: Pure B&W Telegraph Form or Ballot Grid */}
                {question.kind === 'fill_in' && (
                  <div className="flex flex-col gap-3">
                    <div className="news-halftone p-3 border-[2px] border-dashed border-[#000000]">
                      <div className="bg-[#FFFFFF] border-[2px] border-[#000000] p-3 flex flex-col sm:flex-row sm:items-center gap-3">
                        <div className="flex items-center gap-2 shrink-0">
                          <NewsTypewriterIcon size={40} className="hidden sm:block" />
                          <div className="flex flex-col">
                            <label
                              htmlFor={`news-fill-${question.id}`}
                              className="news-font-wire font-extrabold text-[10px] tracking-[0.14em] uppercase"
                            >
                              PRINT OUTPUT
                            </label>
                            <span className="news-font-body italic text-[11px]">
                              Integer value only
                            </span>
                          </div>
                        </div>

                        <input
                          id={`news-fill-${question.id}`}
                          type="text"
                          inputMode="text"
                          value={stringVal}
                          onChange={(e) => onChangeAnswer(question.id, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleEnterOnFill();
                            }
                          }}
                          placeholder="e.g. 0 or -4"
                          autoComplete="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          className="news-input flex-1 min-w-0 h-[52px] px-4 news-font-wire font-extrabold text-[20px] text-[#000000] placeholder:text-[#000000]/40"
                        />
                      </div>
                    </div>

                    {fillError && (
                      <p
                        role="alert"
                        className="m-0 bg-[#000000] text-[#FFFFFF] border-[2px] border-[#000000] px-4 py-2 news-font-wire font-extrabold text-[12px] tracking-wider uppercase"
                      >
                        CORRECTION: {fillError}
                      </p>
                    )}
                  </div>
                )}

                {question.kind === 'single_choice' && (
                  <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-3 m-0 p-0 border-0">
                    <legend className="sr-only">{question.prompt}</legend>
                    {question.options.map((opt) => {
                      const isSelected = stringVal === opt.key;
                      const inputId = `news-${question.id}-${opt.key}`;
                      return (
                        <label
                          key={opt.key}
                          htmlFor={inputId}
                          className={`news-option min-h-[60px] px-3.5 py-2.5 flex items-center gap-3 cursor-pointer select-none ${
                            isSelected ? 'news-option-selected' : ''
                          }`}
                        >
                          <input
                            id={inputId}
                            type="radio"
                            name={`news-${question.id}`}
                            value={opt.key}
                            checked={isSelected}
                            onChange={() => onChangeAnswer(question.id, opt.key)}
                            className="sr-only"
                          />
                          <span
                            className={`w-9 h-9 border-[2px] flex items-center justify-center news-font-headline font-black text-[16px] shrink-0 ${
                              isSelected
                                ? 'bg-[#FFFFFF] text-[#000000] border-[#FFFFFF]'
                                : 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                            }`}
                          >
                            {isSelected ? <Check className="w-5 h-5 stroke-[3.5]" /> : opt.key}
                          </span>
                          <span className="news-font-wire font-bold text-[15px] sm:text-[16px] leading-[1.35] break-words">
                            {opt.label}
                          </span>
                        </label>
                      );
                    })}
                  </fieldset>
                )}

                {/* Bottom Newspaper Folio Footer */}
                <div className="pt-3 border-t-[2px] border-[#000000] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <NewsMegaphone size={28} className="hidden sm:block" />
                    <NewsCoffeeCup size={26} className="hidden sm:block" />
                    <div className="flex flex-col">
                      <span className="news-font-wire font-extrabold text-[9.5px] tracking-[0.12em] uppercase">
                        NO HINTS · SOLUTION VIDEO UNLOCKS AFTER SUBMIT
                      </span>
                      <span className="news-font-body italic text-[11px]">
                        The Daily Compiler · Desk of Control Flow
                      </span>
                    </div>
                  </div>
                  <NewsBarcode code={`CF1-Q0${question.number}-2028`} />
                </div>
              </div>
            </article>
          </NewsRegistrationMarks>
        </div>

        {/* Letterpress Navigation Bar */}
        <nav
          aria-label="Question navigation"
          className="w-full pt-1 pb-8 flex items-center justify-between gap-3"
        >
          {isFirstQuestion ? (
            <div className="news-font-wire font-extrabold text-[10px] tracking-[0.14em] uppercase border-[2px] border-[#000000] bg-[#FFFFFF] px-3 py-2 flex items-center gap-1.5">
              <span>◆</span>
              <span>FRONT PAGE</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="news-btn min-h-[50px] px-5 news-font-headline font-black text-[16px] tracking-wide uppercase flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4.5 h-4.5 stroke-[3]" aria-hidden="true" />
              <span>Prev Page</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNext}
            className="news-btn-ink min-h-[50px] px-6 sm:px-8 news-font-headline font-black text-[16px] sm:text-[17px] tracking-wide uppercase flex items-center gap-2 cursor-pointer"
          >
            <span>{isLastQuestion ? 'Proof Sheet' : 'Next Page'}</span>
            {isLastQuestion ? (
              <ClipboardCheck className="w-4.5 h-4.5 stroke-[2.8]" aria-hidden="true" />
            ) : (
              <ArrowRight className="w-4.5 h-4.5 stroke-[2.8]" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
    </main>
  );
}
