import { ArrowLeft, ArrowRight, Check, ClipboardCheck, Search } from 'lucide-react';
import { Question, RawAnswerValue } from '../../types/quiz';
import { formatMarksLabel, validateFillInput } from '../../utils/grading';
import {
  Y2KBackdropAccents,
  Y2KClockBox,
  Y2KCursorArrow,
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
  const progressPercent = Math.round(((questionIndex + 1) / totalQuestions) * 100);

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
    <main className="y2k-stage w-full px-3 sm:px-6 py-4 sm:py-7 overflow-x-hidden flex-1">
      <Y2KBackdropAccents cloudTint={theme.cloudTint} />

      <div className="relative z-10 mx-auto w-full max-w-[740px] flex flex-col gap-4">
        {/* Retro Search / Address Bar */}
        <div className="y2k-os-window-sm px-2.5 py-2 flex items-center gap-2 bg-white">
          <span
            className="w-7 h-7 rounded-[6px] border-[2.5px] border-[#5B21B6] flex items-center justify-center shrink-0"
            style={{ backgroundColor: theme.barColor }}
            aria-hidden="true"
          >
            <Search className="w-3.5 h-3.5 stroke-[3] text-[#2E1065]" />
          </span>
          <div className="flex-1 min-w-0 bg-[#F9F0FF] border-[2px] border-[#5B21B6] rounded-[6px] px-2.5 py-1 flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-[11px] sm:text-[12px] text-[#4A1D96] truncate">
              C:\GATE2028\DPP_01\{theme.windowTitle}
            </span>
            <span className="font-mono font-extrabold text-[10px] text-[#FF52B8] hidden sm:inline shrink-0">
              {testTitle}
            </span>
          </div>
          <Y2KSparkle size={20} fill="#FFEA75" />
        </div>

        {/* Iconic Y2K Widget Row: Heart Folder + Segmented Loader + Bounding-Box Clock */}
        <header className="flex items-end gap-2.5 sm:gap-3.5">
          <div className="hidden sm:block">
            <Y2KHeartMeter
              filled={3}
              total={3}
              folderColor={theme.folderColor}
              tabColor={theme.folderTabColor}
              label="NO HINTS"
            />
          </div>

          <div className="flex-1 min-w-0">
            <Y2KSegmentedBar
              label={`LOADING ${theme.tag}`}
              current={question.number}
              total={totalQuestions}
              barColor={theme.barColor}
              segmentColors={theme.segmentColors}
            />
          </div>

          <div className="shrink-0 bg-white/80 rounded-[8px] p-0.5">
            <Y2KClockBox
              size={52}
              faceColor={theme.cloudTint}
              hourAngle={-60 + questionIndex * 22}
              minuteAngle={10 + questionIndex * 45}
            />
          </div>
        </header>

        {storageError && (
          <div role="alert" className="y2k-os-window bg-[#FF99D6] px-4 py-3 font-display font-extrabold text-[14px] text-[#2E1065]">
            {storageError}
          </div>
        )}

        {/* Main Multi-Window Pastel Vector Question Card */}
        <div key={question.id} className={`${slideClass} flex flex-col`}>
          {/* Folder Tab crowning the window */}
          <div className="flex items-end justify-between px-3 -mb-[3px] relative z-10">
            <div
              className="border-[3px] border-b-0 border-[#5B21B6] rounded-t-[10px] px-3 py-1 flex items-center gap-1.5"
              style={{ backgroundColor: theme.folderTabColor }}
            >
              <Y2KFolderGlyph size={16} color={theme.folderColor} />
              <span className="font-mono font-extrabold text-[11px] text-[#2E1065] tracking-wider uppercase">
                Q{String(question.number).padStart(2, '0')} OF {String(totalQuestions).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-1.5 pb-1.5">
              <Y2KSpeechTag
                bg={theme.chipBg}
                textColor="#2E1065"
                tail="none"
                className="-rotate-2"
              >
                {formatMarksLabel(question.marks)}
              </Y2KSpeechTag>
            </div>
          </div>

          <section className="y2k-os-window flex flex-col relative z-0">
            {/* Crisp Flat OS Titlebar */}
            <div
              className="y2k-os-bar px-3.5 py-2.5 flex items-center justify-between gap-2"
              style={{ backgroundColor: theme.barColor }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Y2KSparkle size={16} fill="#FFFFFF" />
                <span
                  className="font-mono font-extrabold text-[12px] sm:text-[13px] tracking-[0.1em] uppercase truncate"
                  style={{ color: theme.barTextColor }}
                >
                  {theme.windowTitle}
                </span>
              </div>
              <Y2KWindowControls />
            </div>

            {/* Subtle checkerboard accent strip */}
            <div className="y2k-checker h-2.5 border-b-[2.5px] border-[#5B21B6]" aria-hidden="true" />

            {/* Window Interior */}
            <div className="p-4 sm:p-6 flex flex-col gap-5 text-left bg-white">
              {/* Mascot + Type Sticker + Prompt */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <Y2KSmileyMascot
                      variant={theme.mascotVariant}
                      size={48}
                      className="rotate-[-6deg]"
                    />
                    <div className="flex flex-col items-start gap-1">
                      <Y2KSpeechTag bg={theme.accentBg} textColor={theme.accentText} tail="left">
                        {question.kind === 'fill_in' ? 'TYPE OUTPUT' : 'PICK ONE'}
                      </Y2KSpeechTag>
                    </div>
                  </div>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <Y2KSparkle size={16} fill="#FFFFFF" />
                    <Y2KSparkle size={12} fill={theme.barColor} />
                  </div>
                </div>

                <h1 className="font-display font-extrabold text-[21px] sm:text-[26px] leading-[1.22] tracking-tight text-[#2E1065] whitespace-pre-line m-0">
                  {question.prompt}
                </h1>
                <p className="font-sans font-bold text-[14px] sm:text-[15px] text-[#4A1D96]/85 m-0">
                  {question.instruction}
                </p>
              </div>

              {/* Crisp Flat Retro Code Window */}
              {question.code && (
                <div
                  className="y2k-terminal"
                  style={{ boxShadow: `4px 4px 0 0 ${theme.terminalShadow}` }}
                >
                  <div
                    className="border-b-[3px] border-[#5B21B6] px-3 py-1.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: theme.terminalBar }}
                  >
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-white border-[2px] border-[#5B21B6]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFEA75] border-[2px] border-[#5B21B6]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF99D6] border-[2px] border-[#5B21B6]" />
                    </div>
                    <span className="font-mono font-extrabold text-[11px] tracking-widest text-[#2E1065]">
                      {theme.terminalTitle}
                    </span>
                    <span className="font-mono font-extrabold text-[10px] text-[#5B21B6] bg-white border-[2px] border-[#5B21B6] rounded-[4px] px-1.5 py-0.2">
                      C
                    </span>
                  </div>
                  <pre className="brutal-code-inner w-full p-4 m-0 text-[#E2FFF9] whitespace-pre overflow-x-auto bg-transparent">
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
                  <div className="flex items-stretch gap-2.5">
                    <span
                      className="px-3.5 border-[3px] border-[#5B21B6] rounded-[10px] flex items-center justify-center font-mono font-extrabold text-[18px] text-[#2E1065] shadow-[4px_4px_0_0_#5B21B6] shrink-0"
                      style={{ backgroundColor: theme.chipBg }}
                      aria-hidden="true"
                    >
                      &gt;_
                    </span>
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
                      className="y2k-input flex-1 min-w-0 h-[56px] px-4 font-mono font-extrabold text-[20px] text-[#2E1065] placeholder:text-[#8E9BFF]"
                    />
                  </div>
                  {fillError && (
                    <p
                      role="alert"
                      className="m-0 y2k-sticker bg-[#FF99D6] text-[#2E1065] px-4 py-2 font-display font-extrabold text-[14px]"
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
                    const badgeBg = theme.optionBadges[optIdx % theme.optionBadges.length];
                    return (
                      <label
                        key={opt.key}
                        htmlFor={inputId}
                        className={`y2k-option w-full min-h-[56px] px-3.5 py-2.5 flex items-center gap-3 cursor-pointer select-none ${
                          isSelected ? 'y2k-option-selected' : 'text-[#2E1065]'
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
                          className="w-9 h-9 rounded-[8px] border-[2.5px] border-[#5B21B6] flex items-center justify-center font-display font-extrabold text-[15px] shrink-0 text-[#2E1065]"
                          style={{
                            backgroundColor: isSelected ? '#FFEA75' : badgeBg,
                            color: !isSelected && badgeBg === '#FF52B8' ? '#FFFFFF' : '#2E1065',
                          }}
                        >
                          {isSelected ? <Check className="w-5 h-5 stroke-[3.5]" /> : opt.key}
                        </span>
                        <span className="font-sans font-extrabold text-[16px] sm:text-[17px] leading-[1.35] text-[#2E1065]">
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>
              )}
            </div>

            {/* Classic Media Player Transport Footer */}
            <Y2KMediaTransport
              progressPercent={progressPercent}
              barColor={theme.barColor}
              accentColor={theme.barAccent}
              rightLabel="NO HINTS"
            />
          </section>
        </div>

        {/* Crisp Flat Vector Action Buttons */}
        <nav
          aria-label="Question navigation"
          className="w-full pt-1 pb-6 flex items-center justify-between gap-3"
        >
          {isFirstQuestion ? (
            <div className="sm:hidden">
              <Y2KHeartMeter filled={3} total={3} folderColor="#6EF2DF" tabColor="#FF99D6" />
            </div>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="y2k-vec-btn min-h-[52px] px-5 bg-white font-display font-extrabold text-[17px] text-[#2E1065] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}

          <div className="relative flex items-center">
            <button
              type="button"
              onClick={onNext}
              className="y2k-vec-btn min-h-[52px] px-6 sm:px-7 font-display font-extrabold text-[18px] flex items-center gap-2 cursor-pointer"
              style={{
                backgroundColor: theme.nextBtnBg,
                color: theme.nextBtnText,
              }}
            >
              <span>{isLastQuestion ? 'Review' : 'Next'}</span>
              {isLastQuestion ? (
                <ClipboardCheck className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              )}
            </button>
            <Y2KCursorArrow
              size={24}
              className="hidden sm:block absolute -right-4 -bottom-3 rotate-[-10deg] pointer-events-none"
            />
          </div>
        </nav>
      </div>
    </main>
  );
}
