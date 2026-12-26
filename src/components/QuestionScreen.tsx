import { ArrowLeft, ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { Question, RawAnswerValue } from '../types/quiz';
import { formatMarksLabel, validateFillInput } from '../utils/grading';
import { CpuDiagram } from './diagrams/CpuDiagram';
import { PipelineDiagram } from './diagrams/PipelineDiagram';
import { CodeFillDiagram } from './diagrams/CodeFillDiagram';
import {
  BrutalAsterisk,
  BrutalBackdropShapes,
  BrutalMascotByType,
  BrutalStickerBurst,
  BrutalZigZag,
  getBrutalTheme,
} from './brutal/BrutalDecor';

interface QuestionScreenProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  subpartIndex: number;
  slideDirection: 'next' | 'prev';
  rawAnswer: RawAnswerValue | undefined;
  storageError?: string;
  onChangeAnswer: (questionId: string, value: RawAnswerValue) => void;
  onChangeSubpart: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
}

function CodeWindow({
  code,
  label = 'program.c',
  barBg = '#164452',
  barText = '#F5EFE4',
  shadowHex = '#7A9A6B',
}: {
  code: string;
  label?: string;
  barBg?: string;
  barText?: string;
  shadowHex?: string;
}) {
  return (
    <div
      className="brutal-code-shell w-full"
      style={{ boxShadow: `6px 6px 0 0 ${shadowHex}` }}
    >
      <div
        className="px-3.5 py-2 border-b-[3.5px] border-[#181615] flex items-center justify-between gap-3"
        style={{ backgroundColor: barBg }}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-3.5 h-3.5 bg-[#C85A32] border-2 border-[#181615] rounded-[3px] block" />
          <span className="w-3.5 h-3.5 bg-[#DFA026] border-2 border-[#181615] rounded-[3px] block" />
          <span className="w-3.5 h-3.5 bg-[#7A9A6B] border-2 border-[#181615] rounded-[3px] block" />
        </div>
        <span
          className="font-mono font-extrabold text-[12px] tracking-wide"
          style={{ color: barText }}
        >
          {label}
        </span>
      </div>
      <pre className="brutal-code-inner w-full p-4 m-0 text-[#111111] whitespace-pre bg-white">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  subpartIndex,
  slideDirection,
  rawAnswer,
  storageError,
  onChangeAnswer,
  onChangeSubpart,
  onBack,
  onNext,
}: QuestionScreenProps) {
  const isFirstQuestion = questionIndex === 0 && subpartIndex === 0;
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const progressPercent = Math.round(((questionIndex + 1) / totalQuestions) * 1000) / 10;

  const stringVal = typeof rawAnswer === 'string' ? rawAnswer : '';
  const arrayVal = Array.isArray(rawAnswer) ? rawAnswer : [];
  const mapVal =
    rawAnswer && typeof rawAnswer === 'object' && !Array.isArray(rawAnswer)
      ? rawAnswer
      : {};

  const handleEnterOnFill = () => {
    if (question.kind === 'diagram_single_fill' || question.kind === 'fill_in') {
      const check = validateFillInput(stringVal, question.inputType);
      if (!check.valid) return;
      onNext();
    }
  };

  const toggleMultiOption = (key: string) => {
    if (arrayVal.includes(key)) {
      onChangeAnswer(
        question.id,
        arrayVal.filter((item) => item !== key)
      );
    } else {
      onChangeAnswer(question.id, [...arrayVal, key].sort());
    }
  };

  const fillValidation =
    question.kind === 'diagram_single_fill' || question.kind === 'fill_in'
      ? validateFillInput(stringVal, question.inputType)
      : null;
  const fillError =
    fillValidation && !fillValidation.empty && !fillValidation.valid
      ? fillValidation.error
      : undefined;

  const slideClass = slideDirection === 'next' ? 'animate-slide-next' : 'animate-slide-prev';

  const theme = getBrutalTheme(questionIndex);

  return (
    <main className="brutal-canvas min-h-screen w-full px-4 sm:px-6 py-6 sm:py-9 overflow-x-hidden relative">
      <BrutalBackdropShapes />

      <div className="relative z-10 mx-auto w-full max-w-[720px] flex flex-col gap-5 sm:gap-6">
        {/* Bold comic-zine progress header card */}
        <header className="brutal-card bg-white p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="brutal-stamp px-3 py-1 font-display font-extrabold text-[15px] sm:text-[17px] tabular-nums shrink-0"
                style={{ backgroundColor: theme.headerBg, color: theme.headerText }}
              >
                Q{question.number} / {totalQuestions}
              </span>
              <span className="hidden sm:inline-block font-mono font-extrabold text-[11px] tracking-widest uppercase text-[#111111]/75 truncate">
                {theme.tagLabel}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <BrutalAsterisk size={22} color={theme.badgeBg} className="hidden sm:block" />
              <span
                className="brutal-stamp px-3 py-1 font-display font-extrabold text-[14px] sm:text-[15px] tabular-nums"
                style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
              >
                {formatMarksLabel(question.marks)}
              </span>
            </div>
          </div>

          <div
            className="w-full h-[16px] bg-[#F6EFE2] border-[3px] border-[#111111] rounded-full overflow-hidden p-[1px]"
            role="progressbar"
            aria-valuenow={question.number}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label={`Question ${question.number} of ${totalQuestions}`}
          >
            <div
              className={`h-full ${theme.stripeClass} brutal-stripe-move rounded-full border-r-[3px] border-[#111111] transition-[width] duration-250 ease-out`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>

        {storageError && (
          <div
            role="alert"
            className="brutal-card-sm w-full bg-[#B83227] text-[#FFFCF7] p-3.5 text-[15px] font-extrabold"
          >
            {storageError}
          </div>
        )}

        {/* Animated Question Stage */}
        <section
          key={question.id}
          className={`${slideClass} w-full flex flex-col gap-5 text-left`}
        >
          {/* Prompt card with themed header band + peeking mascot */}
          <div className="brutal-card bg-white overflow-visible relative">
            <BrutalStickerBurst
              bg={theme.badgeBg}
              textColor={theme.badgeText}
              size={58}
              className="hidden sm:flex absolute -top-5 -right-4 z-20"
            >
              Q{String(question.number).padStart(2, '0')}
            </BrutalStickerBurst>

            <div
              className={`h-3.5 w-full rounded-t-[10px] border-b-[4px] border-[#111111] ${theme.stripeClass} brutal-stripe-move`}
              aria-hidden="true"
            />
            <div className="p-4 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <BrutalMascotByType type={theme.mascot} size={50} />
                  <span
                    className="brutal-stamp px-2.5 py-0.5 font-mono font-extrabold text-[11px] uppercase tracking-wider"
                    style={{ backgroundColor: theme.headerBg, color: theme.headerText }}
                  >
                    {theme.tagLabel}
                  </span>
                </div>
                <BrutalZigZag width={52} color={theme.headerBg} className="hidden sm:block" />
              </div>

              <h1 className="font-display font-extrabold text-[23px] sm:text-[29px] leading-[1.18] tracking-tight text-[#111111] m-0">
                {question.prompt}
              </h1>
              <p className="font-sans font-bold text-[15px] sm:text-[17px] leading-[1.5] text-[#111111]/80 m-0">
                {question.instruction}
              </p>
            </div>
          </div>

          {/* Code block inside framed C window */}
          {question.code && (
            <CodeWindow
              code={question.code}
              label="snippet.c"
              barBg={theme.codeBarBg}
              barText={theme.codeBarText}
              shadowHex={theme.shadowHex}
            />
          )}

          {/* Command line below code */}
          {question.command && (
            <CodeWindow
              code={question.command}
              label="terminal"
              barBg="#1E5641"
              barText="#F5EFE4"
              shadowHex="#181615"
            />
          )}

          {/* Answer controls by question kind */}
          {question.kind === 'diagram_single_fill' && (
            <CpuDiagram
              value={stringVal}
              onChange={(val) => onChangeAnswer(question.id, val)}
              onEnter={handleEnterOnFill}
              error={fillError}
            />
          )}

          {question.kind === 'diagram_pipeline' && (
            <PipelineDiagram
              values={mapVal}
              onChange={(blankId, value) =>
                onChangeAnswer(question.id, { ...mapVal, [blankId]: value })
              }
            />
          )}

          {question.kind === 'code_diagram_fills' && (
            <CodeFillDiagram
              codeLines={question.codeLines}
              annotations={question.annotations}
              values={mapVal}
              onChange={(annId, value) =>
                onChangeAnswer(question.id, { ...mapVal, [annId]: value })
              }
            />
          )}

          {question.kind === 'fill_in' && (
            <div className="w-full flex flex-col gap-2.5">
              <label htmlFor={`fill-${question.id}`} className="sr-only">
                Answer for question {question.number}
              </label>
              <input
                id={`fill-${question.id}`}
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
                aria-invalid={fillError ? 'true' : 'false'}
                aria-describedby={fillError ? `fill-error-${question.id}` : undefined}
                placeholder={
                  question.inputType === 'integer' ? 'Enter one number' : 'Enter one word'
                }
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                className="brutal-input w-full h-[60px] px-4 font-mono font-bold text-[19px] text-[#161616]"
              />
              {fillError && (
                <p
                  id={`fill-error-${question.id}`}
                  role="alert"
                  className="brutal-card-sm text-[15px] font-extrabold text-[#FFFCF7] bg-[#B83227] px-4 py-2.5 m-0"
                >
                  {fillError}
                </p>
              )}
            </div>
          )}

          {question.kind === 'short_answer' && (
            <div className="w-full flex flex-col gap-2">
              <label htmlFor={`short-${question.id}`} className="sr-only">
                Short answer for question {question.number}
              </label>
              <textarea
                id={`short-${question.id}`}
                rows={4}
                value={stringVal}
                onChange={(e) => onChangeAnswer(question.id, e.target.value)}
                placeholder="Write your answer here..."
                className="brutal-input w-full min-h-[144px] p-4 font-sans font-medium text-[16px] sm:text-[17px] leading-[1.55] text-[#161616] resize-y"
              />
            </div>
          )}

          {question.kind === 'binary_matrix' && (() => {
            const safeIdx = Math.min(subpartIndex, question.rows.length - 1);
            const activeRow = question.rows[safeIdx];
            const selectedKey = mapVal[activeRow.id] ?? '';

            return (
              <div className="w-full flex flex-col gap-4">
                {/* Row step selector */}
                <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Binary conversion values">
                  {question.rows.map((row, idx) => {
                    const isActive = idx === safeIdx;
                    const answered = Boolean((mapVal[row.id] ?? '').trim());
                    return (
                      <button
                        key={row.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChangeSubpart(idx)}
                        className={`brutal-focus min-h-[48px] min-w-[58px] px-3.5 rounded-[12px] border-[3px] border-[#181615] font-mono font-bold text-[15px] tabular-nums cursor-pointer transition-transform active:translate-x-[2px] active:translate-y-[2px] ${
                          isActive
                            ? 'bg-[#C85A32] text-[#FFFCF7] shadow-[4px_4px_0_0_#181615]'
                            : answered
                              ? 'bg-[#7A9A6B] text-[#181615] shadow-[3px_3px_0_0_#181615]'
                              : 'bg-[#FFFCF7] text-[#181615] shadow-[3px_3px_0_0_#181615]'
                        }`}
                      >
                        {row.valueLabel}
                        <span className="sr-only">{answered ? ' (answered)' : ' (blank)'}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active row poster banner */}
                <div className="brutal-card-sm bg-[#164452] text-[#FFFCF7] px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="font-display font-extrabold text-[24px] tabular-nums">
                    Convert: {activeRow.valueLabel}
                  </span>
                  <span className="bg-[#E8A87C] border-[3px] border-[#181615] rounded-[8px] px-2.5 py-1 font-display font-bold text-[14px] text-[#181615] tabular-nums">
                    Part {safeIdx + 1} / {question.rows.length}
                  </span>
                </div>

                <fieldset className="flex flex-col gap-3 m-0 p-0 border-0">
                  <legend className="sr-only">
                    8-bit two&apos;s complement options for {activeRow.valueLabel}
                  </legend>
                  {activeRow.options.map((opt) => {
                    const isSelected = selectedKey === opt.key;
                    const inputId = `${question.id}-${activeRow.id}-${opt.key}`;
                    return (
                      <label
                        key={opt.key}
                        htmlFor={inputId}
                        className={`brutal-option w-full min-h-[58px] px-4 py-3 flex items-center gap-3.5 cursor-pointer select-none ${
                          isSelected ? 'brutal-option-selected' : 'bg-white'
                        }`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name={`${question.id}-${activeRow.id}`}
                          value={opt.key}
                          checked={isSelected}
                          onChange={() =>
                            onChangeAnswer(question.id, {
                              ...mapVal,
                              [activeRow.id]: opt.key,
                            })
                          }
                          className="sr-only peer"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-7 h-7 shrink-0 rounded-full border-[3px] border-[#161616] flex items-center justify-center peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#161616] ${
                            isSelected ? 'bg-[#161616] text-[#A8BC44]' : 'bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 stroke-[3.5]" />}
                        </span>
                        <span
                          className={`w-8 h-8 shrink-0 rounded-[8px] border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[15px] ${
                            isSelected ? 'bg-[#161616] text-[#A8BC44]' : 'bg-[#FFF8E8] text-[#161616]'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <span className="font-mono font-bold text-[18px] tracking-wider text-[#161616] tabular-nums">
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>
              </div>
            );
          })()}

          {question.kind === 'single_choice' && (
            <fieldset className="flex flex-col gap-3 m-0 p-0 border-0">
              <legend className="sr-only">{question.prompt}</legend>
              {question.options.map((opt) => {
                const isSelected = stringVal === opt.key;
                const inputId = `${question.id}-${opt.key}`;
                return (
                  <label
                    key={opt.key}
                    htmlFor={inputId}
                    className={`brutal-option w-full min-h-[58px] px-4 py-3 flex items-center gap-3.5 cursor-pointer select-none ${
                      isSelected ? 'brutal-option-selected' : 'bg-white'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="radio"
                      name={question.id}
                      value={opt.key}
                      checked={isSelected}
                      onChange={() => onChangeAnswer(question.id, opt.key)}
                      className="sr-only peer"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 shrink-0 rounded-full border-[3px] border-[#161616] flex items-center justify-center peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#161616] ${
                        isSelected ? 'bg-[#161616] text-[#A8BC44]' : 'bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 stroke-[3.5]" />}
                    </span>
                    <span
                      className={`w-8 h-8 shrink-0 rounded-[8px] border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[15px] ${
                        isSelected ? 'bg-[#161616] text-[#A8BC44]' : 'bg-[#FFF8E8] text-[#161616]'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="font-sans font-bold text-[16px] sm:text-[17px] leading-[1.35] text-[#161616]">
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </fieldset>
          )}

          {question.kind === 'multi_select' && (
            <fieldset className="flex flex-col gap-3 m-0 p-0 border-0">
              <legend className="sr-only">{question.prompt}</legend>
              {question.options.map((opt) => {
                const isSelected = arrayVal.includes(opt.key);
                const inputId = `${question.id}-${opt.key}`;
                return (
                  <label
                    key={opt.key}
                    htmlFor={inputId}
                    className={`brutal-option w-full min-h-[58px] px-4 py-3 flex items-center gap-3.5 cursor-pointer select-none ${
                      isSelected ? 'brutal-option-selected' : 'bg-white'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="checkbox"
                      name={question.id}
                      value={opt.key}
                      checked={isSelected}
                      onChange={() => toggleMultiOption(opt.key)}
                      className="sr-only peer"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 shrink-0 rounded-[7px] border-[3px] border-[#161616] flex items-center justify-center peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#161616] ${
                        isSelected ? 'bg-[#161616] text-[#A8BC44]' : 'bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-4.5 h-4.5 stroke-[3.5]" />}
                    </span>
                    <span
                      className={`w-8 h-8 shrink-0 rounded-[8px] border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[15px] ${
                        isSelected ? 'bg-[#161616] text-[#A8BC44]' : 'bg-[#FFF8E8] text-[#161616]'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="font-sans font-bold text-[16px] sm:text-[17px] leading-[1.35] text-[#161616]">
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </fieldset>
          )}
        </section>

        {/* Chunky navigation buttons below answers */}
        <nav
          aria-label="Question navigation"
          className="w-full pt-2 pb-6 flex items-center justify-between gap-4"
        >
          {isFirstQuestion ? (
            <div />
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="brutal-btn brutal-focus min-h-[54px] px-6 bg-white text-[#161616] font-display font-extrabold text-[18px] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNext}
            className={`brutal-btn brutal-focus min-h-[54px] px-7 text-[#FFFCF7] font-display font-extrabold text-[19px] flex items-center gap-2 cursor-pointer ${
              isLastQuestion ? 'bg-[#C85A32]' : 'bg-[#164452]'
            }`}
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
