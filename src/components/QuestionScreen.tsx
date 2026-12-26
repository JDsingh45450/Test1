import { ArrowLeft, ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { Question, RawAnswerValue } from '../types/quiz';
import { formatMarksLabel, validateFillInput } from '../utils/grading';
import { CpuDiagram } from './diagrams/CpuDiagram';
import { PipelineDiagram } from './diagrams/PipelineDiagram';
import { CodeFillDiagram } from './diagrams/CodeFillDiagram';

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

function CodeWindow({ code, label = 'program.c' }: { code: string; label?: string }) {
  return (
    <div className="brutal-code-shell w-full">
      <div className="bg-[#161616] px-3.5 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-3.5 h-3.5 bg-[#FF85B5] border-2 border-[#FFF8E8] rounded-[3px] block" />
          <span className="w-3.5 h-3.5 bg-[#FFDE38] border-2 border-[#FFF8E8] rounded-[3px] block" />
          <span className="w-3.5 h-3.5 bg-[#93E8BC] border-2 border-[#FFF8E8] rounded-[3px] block" />
        </div>
        <span className="font-mono font-bold text-[12px] text-[#FFF8E8] tracking-wide">
          {label}
        </span>
      </div>
      <pre className="brutal-code-inner w-full p-4 m-0 text-[#161616] whitespace-pre bg-white">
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

  const ribbonColor =
    question.marks >= 5
      ? 'bg-[#FF85B5]'
      : question.marks >= 2
        ? 'bg-[#C3ACFF]'
        : 'bg-[#FFDE38]';

  return (
    <main className="brutal-canvas min-h-screen w-full px-4 sm:px-6 py-6 sm:py-9 overflow-x-hidden">
      <div className="mx-auto w-full max-w-[720px] flex flex-col gap-6">
        {/* Bold comic-zine progress header card */}
        <header className="brutal-card bg-white p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <span className="brutal-stamp bg-[#FFDE38] px-3 py-1 font-display font-extrabold text-[16px] sm:text-[17px] text-[#161616] tabular-nums">
              Q{question.number} of {totalQuestions}
            </span>
            <span className="brutal-stamp bg-[#FF85B5] px-3 py-1 font-display font-extrabold text-[15px] sm:text-[16px] text-[#161616] tabular-nums">
              {formatMarksLabel(question.marks)}
            </span>
          </div>
          <div
            className="w-full h-[14px] bg-[#FFF8E8] border-[3px] border-[#161616] rounded-full overflow-hidden p-[1px]"
            role="progressbar"
            aria-valuenow={question.number}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label={`Question ${question.number} of ${totalQuestions}`}
          >
            <div
              className="h-full brutal-stripes rounded-full border-r-[3px] border-[#161616] transition-[width] duration-200 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>

        {storageError && (
          <div
            role="alert"
            className="brutal-card-sm w-full bg-[#FF85B5] p-3.5 text-[15px] font-extrabold text-[#161616]"
          >
            {storageError}
          </div>
        )}

        {/* Animated Question Stage */}
        <section
          key={question.id}
          className={`${slideClass} w-full flex flex-col gap-5 text-left`}
        >
          {/* Prompt card with solid colored top band */}
          <div className="brutal-card bg-white overflow-hidden">
            <div className={`h-3 w-full border-b-[4px] border-[#161616] ${ribbonColor}`} aria-hidden="true" />
            <div className="p-4 sm:p-6 flex flex-col gap-2.5">
              <h1 className="font-display font-extrabold text-[24px] sm:text-[30px] leading-[1.18] tracking-tight text-[#161616]">
                {question.prompt}
              </h1>
              <p className="font-sans font-medium text-[16px] sm:text-[18px] leading-[1.5] text-[#161616]/85 m-0">
                {question.instruction}
              </p>
            </div>
          </div>

          {/* Code block inside framed C window */}
          {question.code && <CodeWindow code={question.code} label="snippet.c" />}

          {/* Command line below code */}
          {question.command && <CodeWindow code={question.command} label="terminal" />}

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
                  className="brutal-card-sm text-[15px] font-extrabold text-[#161616] bg-[#FF85B5] px-4 py-2.5 m-0"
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
                        className={`brutal-focus min-h-[48px] min-w-[58px] px-3.5 rounded-[12px] border-[3px] border-[#161616] font-mono font-bold text-[15px] tabular-nums cursor-pointer transition-transform active:translate-x-[2px] active:translate-y-[2px] ${
                          isActive
                            ? 'bg-[#FFDE38] shadow-[4px_4px_0_0_#161616]'
                            : answered
                              ? 'bg-[#C3ACFF] shadow-[3px_3px_0_0_#161616]'
                              : 'bg-white shadow-[3px_3px_0_0_#161616]'
                        }`}
                      >
                        {row.valueLabel}
                        <span className="sr-only">{answered ? ' (answered)' : ' (blank)'}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active row poster banner */}
                <div className="brutal-card-sm bg-[#FFDE38] px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="font-display font-extrabold text-[24px] text-[#161616] tabular-nums">
                    Convert: {activeRow.valueLabel}
                  </span>
                  <span className="bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-1 font-display font-bold text-[14px] text-[#161616] tabular-nums">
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
                            isSelected ? 'bg-[#161616] text-[#FFDE38]' : 'bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 stroke-[3.5]" />}
                        </span>
                        <span
                          className={`w-8 h-8 shrink-0 rounded-[8px] border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[15px] ${
                            isSelected ? 'bg-[#161616] text-[#FFDE38]' : 'bg-[#FFF8E8] text-[#161616]'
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
                        isSelected ? 'bg-[#161616] text-[#FFDE38]' : 'bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 stroke-[3.5]" />}
                    </span>
                    <span
                      className={`w-8 h-8 shrink-0 rounded-[8px] border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[15px] ${
                        isSelected ? 'bg-[#161616] text-[#FFDE38]' : 'bg-[#FFF8E8] text-[#161616]'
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
                        isSelected ? 'bg-[#161616] text-[#FFDE38]' : 'bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-4.5 h-4.5 stroke-[3.5]" />}
                    </span>
                    <span
                      className={`w-8 h-8 shrink-0 rounded-[8px] border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[15px] ${
                        isSelected ? 'bg-[#161616] text-[#FFDE38]' : 'bg-[#FFF8E8] text-[#161616]'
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
            className={`brutal-btn brutal-focus min-h-[54px] px-7 text-[#161616] font-display font-extrabold text-[19px] flex items-center gap-2 cursor-pointer ${
              isLastQuestion ? 'bg-[#FF85B5]' : 'bg-[#FFDE38]'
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
