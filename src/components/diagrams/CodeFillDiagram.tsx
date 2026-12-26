import { ArrowRight, CornerDownRight } from 'lucide-react';
import { CodeAnnotationDef } from '../../types/quiz';
import { validateFillInput } from '../../utils/grading';

interface CodeFillDiagramProps {
  codeLines: string[];
  annotations: CodeAnnotationDef[];
  values: Record<string, string>;
  onChange?: (annotationId: string, value: string) => void;
  readOnly?: boolean;
  idPrefix?: string;
}

function AnnotationCallout({
  annotation,
  value,
  onChange,
  readOnly,
  idPrefix,
  accentClass,
}: {
  annotation: CodeAnnotationDef;
  value: string;
  onChange?: (annotationId: string, value: string) => void;
  readOnly: boolean;
  idPrefix: string;
  accentClass: string;
}) {
  const inputId = `${idPrefix}-${annotation.id}`;
  const check = validateFillInput(value, annotation.inputType);
  const error = !readOnly && !check.empty && !check.valid ? check.error : undefined;

  return (
    <div className={`w-full ${accentClass} border-[3px] border-[#161616] rounded-[12px] p-3 flex flex-col gap-2`}>
      <div className="flex flex-wrap items-center gap-2 font-sans font-extrabold text-[14px] sm:text-[15px] leading-[1.35] text-[#161616]">
        <span className="bg-[#161616] text-[#FFF8E8] rounded-[6px] px-1.5 py-0.5 font-display font-extrabold text-[12px]">
          ({annotation.label})
        </span>
        <span>{annotation.prefix}</span>
        {readOnly ? (
          <span className="inline-block bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-0.5 font-mono font-bold text-[14px] text-[#161616]">
            {value.trim() ? value : 'Blank'}
          </span>
        ) : (
          <input
            id={inputId}
            type="text"
            inputMode={annotation.inputType === 'integer' ? 'numeric' : 'text'}
            value={value}
            onChange={(e) => onChange?.(annotation.id, e.target.value)}
            placeholder={annotation.inputType === 'integer' ? '1 number' : '1 word'}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-label={`Blank (${annotation.label}) for ${annotation.lineLabel}`}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className="brutal-focus w-[108px] h-[44px] px-2.5 bg-white border-[3px] border-[#161616] rounded-[9px] font-mono font-bold text-[15px] text-[#161616] text-center"
          />
        )}
        {annotation.suffix && <span>{annotation.suffix}</span>}
      </div>
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="m-0 text-[13px] font-extrabold text-[#161616] bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-1"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function CodeFillDiagram({
  codeLines,
  annotations,
  values,
  onChange,
  readOnly = false,
  idPrefix = 'code-fill',
}: CodeFillDiagramProps) {
  const byLine = new Map<number, CodeAnnotationDef>();
  for (const ann of annotations) {
    byLine.set(ann.lineIndex, ann);
  }

  return (
    <div
      className={`w-full bg-white border-[4px] border-[#161616] rounded-[14px] overflow-hidden ${
        readOnly ? '' : 'shadow-[7px_7px_0_0_#161616]'
      }`}
      aria-label="Annotated C program diagram with fill-in callouts"
    >
      <div className="bg-[#164452] px-4 py-2 flex items-center justify-between gap-2 border-b-[3px] border-[#181615]">
        <span className="font-mono font-bold text-[12px] text-[#F5EFE4] tracking-wide">
          annotated_main.c
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-3 h-3 bg-[#C85A32] border-2 border-[#F5EFE4] rounded-[2px] block" />
          <span className="w-3 h-3 bg-[#DFA026] border-2 border-[#F5EFE4] rounded-[2px] block" />
          <span className="w-3 h-3 bg-[#A8BC44] border-2 border-[#F5EFE4] rounded-[2px] block" />
        </div>
      </div>

      {/* Desktop: unified row-aligned code lines + arrowed callouts */}
      <div className="hidden md:flex flex-col p-4 sm:p-5 gap-1">
        {codeLines.map((line, idx) => {
          const ann = byLine.get(idx);
          const accentClass = ann?.id === 'i' ? 'bg-[#E8A87C]' : 'bg-[#99C4D2]';
          return (
            <div
              key={idx}
              className="grid grid-cols-[minmax(0,0.92fr)_34px_minmax(0,1.08fr)] items-center min-h-[34px]"
            >
              <div
                className={`px-3 py-1 font-mono text-[14px] leading-[1.5] whitespace-pre overflow-x-auto ${
                  ann
                    ? 'bg-[#FFF8E8] border-[3px] border-[#161616] rounded-[9px] font-bold text-[#161616]'
                    : 'text-[#161616]'
                }`}
              >
                {line}
              </div>

              {ann ? (
                <div className="flex justify-center text-[#161616]" aria-hidden="true">
                  <ArrowRight className="w-5 h-5 stroke-[3.2]" />
                </div>
              ) : (
                <div />
              )}

              {ann ? (
                <div className="py-1">
                  <AnnotationCallout
                    annotation={ann}
                    value={values[ann.id] ?? ''}
                    onChange={onChange}
                    readOnly={readOnly}
                    idPrefix={idPrefix}
                    accentClass={accentClass}
                  />
                </div>
              ) : (
                <div />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: full code block with highlighted lines + arrowed callouts stacked cleanly */}
      <div className="md:hidden p-3.5 flex flex-col gap-3">
        <div className="bg-[#FFF8E8] border-[3px] border-[#161616] rounded-[12px] p-3 overflow-x-auto">
          <div className="flex flex-col min-w-max">
            {codeLines.map((line, idx) => {
              const ann = byLine.get(idx);
              const hl = ann?.id === 'i' ? 'bg-[#E8A87C]' : 'bg-[#99C4D2]';
              return (
                <div
                  key={idx}
                  className={`px-2 py-0.5 font-mono text-[14px] leading-[1.55] whitespace-pre flex items-center justify-between gap-3 ${
                    ann ? `${hl} border-2 border-[#161616] rounded-[6px] font-bold text-[#161616] my-0.5` : 'text-[#161616]'
                  }`}
                >
                  <span>{line}</span>
                  {ann && (
                    <span className="font-display font-extrabold text-[12px] shrink-0">
                      &larr; ({ann.label})
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {annotations.map((ann) => (
            <div key={ann.id} className="flex items-start gap-2">
              <CornerDownRight
                className="w-5 h-5 mt-3 shrink-0 text-[#161616] stroke-[3]"
                aria-hidden="true"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <span className="font-mono text-[13px] font-bold text-[#161616]/85">
                  {ann.lineLabel}
                </span>
                <AnnotationCallout
                  annotation={ann}
                  value={values[ann.id] ?? ''}
                  onChange={onChange}
                  readOnly={readOnly}
                  idPrefix={`${idPrefix}-m`}
                  accentClass={ann.id === 'i' ? 'bg-[#E8A87C]' : 'bg-[#99C4D2]'}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
