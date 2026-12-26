import { ArrowDown, ArrowRight, CornerDownRight } from 'lucide-react';

interface PipelineDiagramProps {
  values: Record<string, string>;
  onChange?: (blankId: string, value: string) => void;
  readOnly?: boolean;
  idPrefix?: string;
}

function StaticNode({ label, bg = 'bg-white' }: { label: string; bg?: string }) {
  return (
    <div
      className={`w-full min-h-[48px] ${bg} border-[3px] border-[#161616] rounded-[12px] px-4 py-2.5 flex items-center justify-center text-center font-display font-extrabold text-[15px] sm:text-[16px] text-[#161616]`}
    >
      {label}
    </div>
  );
}

function DownArrow() {
  return (
    <div className="flex justify-center py-0.5 text-[#161616]" aria-hidden="true">
      <ArrowDown className="w-5 h-5 stroke-[3.2]" />
    </div>
  );
}

function BlankBox({
  id,
  label,
  value,
  onChange,
  readOnly,
  idPrefix,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange?: (blankId: string, value: string) => void;
  readOnly: boolean;
  idPrefix: string;
  placeholder: string;
}) {
  const inputId = `${idPrefix}-${id}`;
  return (
    <div className="w-full bg-[#DFD4C2] border-[3px] border-[#181615] rounded-[12px] overflow-hidden">
      <div className="bg-[#164452] px-3 py-1 flex items-center justify-between border-b-[2px] border-[#181615]">
        <label
          htmlFor={readOnly ? undefined : inputId}
          className="font-display font-extrabold text-[13px] text-[#F5EFE4]"
        >
          Blank ({label})
        </label>
      </div>
      <div className="p-2.5">
        {readOnly ? (
          <div className="w-full min-h-[44px] bg-[#FFF8E8] border-[3px] border-[#161616] rounded-[10px] px-3 py-2 flex items-center justify-center text-center font-mono font-bold text-[14px] sm:text-[15px] text-[#161616] break-words">
            {value.trim() ? value : 'Blank'}
          </div>
        ) : (
          <input
            id={inputId}
            type="text"
            value={value}
            onChange={(e) => onChange?.(id, e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            aria-label={`Blank (${label}): ${placeholder}`}
            className="brutal-focus w-full h-[46px] px-3 bg-white border-[3px] border-[#161616] rounded-[10px] font-sans font-bold text-[15px] text-[#161616] text-center"
          />
        )}
      </div>
    </div>
  );
}

function CalloutCard({
  id,
  label,
  prefix,
  suffix,
  value,
  onChange,
  readOnly,
  idPrefix,
  accentClass,
}: {
  id: string;
  label: string;
  prefix: string;
  suffix: string;
  value: string;
  onChange?: (blankId: string, value: string) => void;
  readOnly: boolean;
  idPrefix: string;
  accentClass: string;
}) {
  const inputId = `${idPrefix}-${id}`;
  return (
    <div className={`w-full ${accentClass} border-[3px] border-[#161616] rounded-[12px] p-3 flex flex-col gap-2`}>
      <p className="m-0 font-sans font-extrabold text-[14px] sm:text-[15px] leading-[1.35] text-[#161616]">
        {prefix}{' '}
        <span className="inline-block bg-[#161616] text-[#FFF8E8] rounded-[6px] px-1.5 py-0.5 font-display font-extrabold text-[12px] align-middle">
          ({label})
        </span>
        {suffix ? ` ${suffix}` : ''}
      </p>
      {readOnly ? (
        <div className="w-full min-h-[42px] bg-white border-[3px] border-[#161616] rounded-[10px] px-3 py-1.5 flex items-center justify-center font-mono font-bold text-[14px] text-[#161616] break-words">
          {value.trim() ? value : 'Blank'}
        </div>
      ) : (
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange?.(id, e.target.value)}
          placeholder="Type answer"
          autoComplete="off"
          spellCheck={false}
          aria-label={`Blank (${label}): ${prefix} ${suffix}`.trim()}
          className="brutal-focus w-full h-[46px] px-3 bg-white border-[3px] border-[#161616] rounded-[10px] font-sans font-bold text-[15px] text-[#161616]"
        />
      )}
    </div>
  );
}

export function PipelineDiagram({
  values,
  onChange,
  readOnly = false,
  idPrefix = 'pipeline-input',
}: PipelineDiagramProps) {
  return (
    <div
      className={`w-full bg-white border-[4px] border-[#161616] rounded-[14px] overflow-hidden ${
        readOnly ? '' : 'shadow-[7px_7px_0_0_#161616]'
      }`}
      aria-label="Compilation pipeline diagram with five blanks"
    >
      <div className="bg-[#164452] px-4 py-2 flex items-center justify-between gap-2 border-b-[3px] border-[#181615]">
        <span className="font-mono font-bold text-[12px] text-[#F5EFE4] tracking-wide">
          build_pipeline_diagram
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-3 h-3 bg-[#C85A32] border-2 border-[#F5EFE4] rounded-[2px] block" />
          <span className="w-3 h-3 bg-[#DFA026] border-2 border-[#F5EFE4] rounded-[2px] block" />
          <span className="w-3 h-3 bg-[#A8BC44] border-2 border-[#F5EFE4] rounded-[2px] block" />
        </div>
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col gap-1">
        {/* 1. Source Program */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <StaticNode label="Source Program" bg="bg-[#62B89A]" />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 2. Preprocessor */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <StaticNode label="Preprocessor" />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 3. Blank (i) */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <BlankBox
            id="i"
            label="i"
            value={values.i ?? ''}
            onChange={onChange}
            readOnly={readOnly}
            idPrefix={idPrefix}
            placeholder="Type answer for (i)"
          />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 4. Compiler */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <StaticNode label="Compiler" />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 5. Target Assembly Program */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <StaticNode label="Target Assembly Program" bg="bg-[#FFF8E8]" />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 6. Assembler -> Callout (v) */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center gap-2 md:gap-0">
          <StaticNode label="Assembler" />
          <div className="hidden md:flex justify-center text-[#161616]" aria-hidden="true">
            <ArrowRight className="w-5 h-5 stroke-[3.2]" />
          </div>
          <div className="flex items-start gap-2 pl-3 md:pl-0">
            <CornerDownRight
              className="w-5 h-5 mt-3 shrink-0 text-[#161616] md:hidden stroke-[3]"
              aria-hidden="true"
            />
            <CalloutCard
              id="v"
              label="v"
              prefix="Output of assembler is"
              suffix=""
              value={values.v ?? ''}
              onChange={onChange}
              readOnly={readOnly}
              idPrefix={idPrefix}
              accentClass="bg-[#E8A87C]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 7. Blank (ii) -> Callout (iv) */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center gap-2 md:gap-0">
          <BlankBox
            id="ii"
            label="ii"
            value={values.ii ?? ''}
            onChange={onChange}
            readOnly={readOnly}
            idPrefix={idPrefix}
            placeholder="Type answer for (ii)"
          />
          <div className="hidden md:flex justify-center text-[#161616]" aria-hidden="true">
            <ArrowRight className="w-5 h-5 stroke-[3.2]" />
          </div>
          <div className="flex items-start gap-2 pl-3 md:pl-0">
            <CornerDownRight
              className="w-5 h-5 mt-3 shrink-0 text-[#161616] md:hidden stroke-[3]"
              aria-hidden="true"
            />
            <CalloutCard
              id="iv"
              label="iv"
              prefix="It can be executed on any part of main"
              suffix=""
              value={values.iv ?? ''}
              onChange={onChange}
              readOnly={readOnly}
              idPrefix={idPrefix}
              accentClass="bg-[#99C4D2]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 8. Linker & Loader */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <StaticNode label="Linker & Loader" />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)]">
          <DownArrow />
        </div>

        {/* 9. Blank (iii) */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,0.95fr)] items-center">
          <BlankBox
            id="iii"
            label="iii"
            value={values.iii ?? ''}
            onChange={onChange}
            readOnly={readOnly}
            idPrefix={idPrefix}
            placeholder="Type answer for (iii)"
          />
          <div className="hidden md:block" />
          <div className="hidden md:block" />
        </div>
      </div>
    </div>
  );
}
