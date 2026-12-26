import { ArrowLeft, ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { Question, RawAnswerValue } from '../../types/quiz';
import { formatMarksLabel, validateFillInput } from '../../utils/grading';
import {
  Y2KBackdropAccents,
  Y2KBarcode,
  Y2KMiniCD,
  Y2KSparkle,
  getY2KTheme,
} from './Y2KDecor';

interface Y2KQuizScreenProps {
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

const OPTION_BADGE_COLORS = ['#00E5FF', '#FF2EA6', '#A8FF00', '#FF7A00'];

export function Y2KQuizScreen({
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
}: Y2KQuizScreenProps) {
  const theme = getY2KTheme(questionIndex);
  const isFirstQuestion = questionIndex === 0;
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const progressPercent = Math.round(((questionIndex + 1) / totalQuestions) * 1000) / 10;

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

  const slideClass = slideDirection === 'next' ? 'animate-slide-next' : 'animate-slide-prev';

  return (
    <main className="y2k-stage w-full px-3.5 sm:px-6 py-5 sm:py-8 overflow-x-hidden flex-1">
      <Y2KBackdropAccents />

      <div className="relative z-10 mx-auto w-full max-w-[740px] flex flex-col gap-5">
        {/* Glossy Y2K Cyber Player Header */}
        <header className="y2k-holo-frame y2k-prism-move">
          <div className="bg-[#12082E]/95 rounded-[18px] p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2.5 flex-wrap">
              <div className="flex items-center gap-2.5 min-w-0">
                <Y2KMiniCD size={36} />
                <div className="flex flex-col min-w-0">
                  <span className="font-mono font-bold text-[10px] tracking-[0.22em] text-[#00E5FF] uppercase truncate">
                    {testTitle}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-extrabold text-[19px] sm:text-[22px] text-white tabular-nums leading-tight">
                      Q{String(question.number).padStart(2, '0')} / {String(totalQuestions).padStart(2, '0')}
                    </span>
                    <span
                      className="y2k-sticker px-2.5 py-0.5 font-mono font-bold text-[10px]"
                      style={{ backgroundColor: theme.chipBg, color: '#140B33' }}
                    >
                      {formatMarksLabel(question.marks).toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Y2KSparkle color={theme.starColors[0]} size={18} />
                <Y2KBarcode label={theme.tag.split(' ')[0]} />
              </div>
            </div>

            {/* Rainbow Prism Progress Track */}
            <div
              className="w-full h-[14px] rounded-full bg-[#090418] border-[2px] border-white/60 p-[2px] overflow-hidden"
              role="progressbar"
              aria-valuenow={question.number}
              aria-valuemin={1}
              aria-valuemax={totalQuestions}
              aria-label={`Question ${question.number} of ${totalQuestions}`}
            >
              <div
                className="h-full rounded-full y2k-rainbow-bar y2k-shimmer transition-[width] duration-250 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Quick question node pills (non-revealing) */}
            <div className="flex items-center justify-between gap-1.5 overflow-x-auto pb-0.5">
              {Array.from({ length: totalQuestions }, (_, idx) => {
                const t = getY2KTheme(idx);
                const active = idx === questionIndex;
                return (
                  <span
                    key={idx}
                    className={`flex-1 min-w-[26px] h-[6px] rounded-full transition-all ${
                      active ? 'scale-y-150 border border-white' : 'opacity-45'
                    }`}
                    style={{
                      backgroundColor: idx <= questionIndex ? t.accentHex : 'rgba(255,255,255,0.28)',
                    }}
                    aria-hidden="true"
                  />
                );
              })}
            </div>
          </div>
        </header>

        {storageError && (
          <div
            role="alert"
            className="y2k-holo-frame"
          >
            <div className="bg-[#FF2EA6] text-white rounded-[18px] px-4 py-3 font-display font-extrabold text-[14px]">
              {storageError}
            </div>
          </div>
        )}

        {/* Unique Multi-Color Y2K Question Window */}
        <section
          key={question.id}
          className={`${slideClass} y2k-holo-frame`}
          style={{
            boxShadow: `0 14px 36px rgba(0,0,0,0.52), 0 0 30px ${theme.glowColor}`,
          }}
        >
          <div className="y2k-window flex flex-col">
            {/* Glossy Chrome Aqua OS Titlebar */}
            <div
              className="y2k-chrome-bar px-4 py-2.5 flex items-center justify-between gap-2"
              style={{ background: theme.barGradient }}
            >
              <div className="flex items-center gap-1.5 z-10" aria-hidden="true">
                {theme.orbColors.map((c, idx) => (
                  <span key={idx} className="y2k-orb" style={{ backgroundColor: c }} />
                ))}
              </div>
              <span
                className="font-mono font-bold text-[11px] sm:text-[12px] tracking-[0.16em] z-10 truncate"
                style={{ color: theme.accentText === '#FFFFFF' ? '#FFFFFF' : '#140B33' }}
              >
                {theme.tag}
              </span>
              <div className="z-10 flex items-center gap-1">
                <Y2KSparkle color={theme.starColors[1]} size={15} />
              </div>
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-5 text-left">
              {/* Prompt */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className="y2k-sticker px-3 py-0.5 font-mono font-bold text-[11px]"
                    style={{
                      backgroundColor: theme.accentHex,
                      color: theme.accentText,
                    }}
                  >
                    {question.kind === 'fill_in' ? 'TYPE OUTPUT' : 'PICK ONE'}
                  </span>
                  <span className="font-mono font-bold text-[11px] tracking-widest text-[#7B2FFF]">
                    ★ NO HINTS ★
                  </span>
                </div>

                <h1 className="font-display font-extrabold text-[22px] sm:text-[27px] leading-[1.2] tracking-tight text-[#140B33] whitespace-pre-line m-0">
                  {question.prompt}
                </h1>
                <p className="font-sans font-bold text-[15px] text-[#261152]/75 m-0">
                  {question.instruction}
                </p>
              </div>

              {/* Cyber Code Terminal */}
              {question.code && (
                <div
                  className="y2k-terminal"
                  style={{ borderColor: theme.terminalBorder }}
                >
                  <div className="bg-[#261152]/95 border-b border-white/20 px-3.5 py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF2EA6]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFF000]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00FFA6]" />
                    </div>
                    <span className="font-mono font-bold text-[11px] tracking-widest text-[#00E5FF]">
                      {theme.terminalTitle}
                    </span>
                    <span className="font-mono font-bold text-[10px] text-[#FF85E4]">
                      C11
                    </span>
                  </div>
                  <pre className="brutal-code-inner w-full p-4 m-0 text-[#E9FFF9] whitespace-pre overflow-x-auto bg-transparent">
                    <code>{question.code}</code>
                  </pre>
                </div>
              )}

              {/* Answer Controls */}
              {question.kind === 'fill_in' && (
                <div className="flex flex-col gap-2.5">
                  <label htmlFor={`y2k-fill-${question.id}`} className="sr-only">
                    Answer for question {question.number}
                  </label>
                  <div
                    className="p-[3px] rounded-[16px]"
                    style={{ background: theme.barGradient }}
                  >
                    <input
                      id={`y2k-fill-${question.id}`}
                      type="text"
                      inputMode={question.inputType === 'integer' ? 'numeric' : 'text'}
                      value={stringVal}
                      onChange={(e) => onChangeAnswer(question.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleEnterOnFill();
                        }
                      }}
                      placeholder="Enter one number"
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      className="w-full h-[58px] px-4 rounded-[13px] bg-white font-mono font-bold text-[20px] text-[#140B33] outline-none focus:bg-[#FFFDF0]"
                    />
                  </div>
                  {fillError && (
                    <p
                      role="alert"
                      className="m-0 rounded-[12px] bg-[#FF2EA6] text-white px-4 py-2 font-display font-extrabold text-[14px]"
                    >
                      {fillError}
                    </p>
                  )}
                </div>
              )}

              {question.kind === 'single_choice' && (
                <fieldset className="flex flex-col gap-3 m-0 p-0 border-0">
                  <legend className="sr-only">{question.prompt}</legend>
                  {question.options.map((opt, optIdx) => {
                    const isSelected = stringVal === opt.key;
                    const inputId = `y2k-${question.id}-${opt.key}`;
                    const badgeBg = OPTION_BADGE_COLORS[optIdx % OPTION_BADGE_COLORS.length];
                    return (
                      <label
                        key={opt.key}
                        htmlFor={inputId}
                        className={`y2k-option w-full min-h-[58px] px-4 py-3 flex items-center gap-3.5 cursor-pointer select-none ${
                          isSelected ? 'y2k-option-selected' : 'text-[#140B33]'
                        }`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name={`y2k-${question.id}`}
                          value={opt.key}
                          checked={isSelected}
                          onChange={() => onChangeAnswer(question.id, opt.key)}
                          className="sr-only peer"
                        />
                        <span
                          className="w-9 h-9 rounded-full border-[2.5px] border-white shadow-[0_2px_0_rgba(20,11,51,0.35)] flex items-center justify-center font-display font-extrabold text-[15px] shrink-0"
                          style={{
                            backgroundColor: isSelected ? '#FFF000' : badgeBg,
                            color: isSelected || badgeBg !== '#FF2EA6' ? '#140B33' : '#FFFFFF',
                          }}
                        >
                          {isSelected ? <Check className="w-5 h-5 stroke-[3.5]" /> : opt.key}
                        </span>
                        <span className="font-sans font-extrabold text-[16px] sm:text-[17px] leading-[1.35]">
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>
              )}
            </div>
          </div>
        </section>

        {/* Glossy Gel Capsule Navigation */}
        <nav
          aria-label="Question navigation"
          className="w-full pt-1 pb-6 flex items-center justify-between gap-3"
        >
          {isFirstQuestion ? (
            <div />
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="y2k-gel-btn min-h-[54px] px-6 font-display font-extrabold text-[17px] text-[#140B33] flex items-center gap-2 cursor-pointer"
              style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #C7E8FF 100%)' }}
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNext}
            className="y2k-gel-btn min-h-[54px] px-7 font-display font-extrabold text-[18px] text-[#140B33] flex items-center gap-2 cursor-pointer"
            style={{ background: theme.nextBtnGradient }}
          >
            <span>{isLastQuestion ? 'Review' : 'Next'}</span>
            {isLastQuestion ? (
              <ClipboardCheck className="w-5 h-5 stroke-[3]" aria-hidden="true" />
            ) : (
              <ArrowRight className="w-5 h-5 stroke-[3]" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
    </main>
  );
}
