import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';

interface CpuDiagramProps {
  value: string;
  onChange?: (val: string) => void;
  onEnter?: () => void;
  error?: string;
  readOnly?: boolean;
  inputId?: string;
}

export function CpuDiagram({
  value,
  onChange,
  onEnter,
  error,
  readOnly = false,
  inputId = 'q1-cpu-input',
}: CpuDiagramProps) {
  return (
    <div
      className={`w-full bg-white border-[4px] border-[#161616] rounded-[14px] overflow-hidden ${
        readOnly ? '' : 'shadow-[7px_7px_0_0_#161616]'
      }`}
      aria-label="CPU architecture diagram"
    >
      <div className="bg-[#161616] px-4 py-2 flex items-center justify-between gap-2">
        <span className="font-mono font-bold text-[12px] text-[#FFF8E8] tracking-wide">
          cpu_block_diagram
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-3 h-3 bg-[#FF85B5] border-2 border-[#FFF8E8] rounded-[2px] block" />
          <span className="w-3 h-3 bg-[#FFDE38] border-2 border-[#FFF8E8] rounded-[2px] block" />
          <span className="w-3 h-3 bg-[#93E8BC] border-2 border-[#FFF8E8] rounded-[2px] block" />
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {/* Row 1: Input -> CPU -> Output (stacks vertically on narrow screens) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
          {/* Input block */}
          <div className="w-full sm:w-[118px] min-h-[58px] bg-[#93E8BC] border-[3px] border-[#161616] rounded-[12px] px-4 py-3 flex items-center justify-center font-display font-extrabold text-[16px] text-[#161616]">
            Input
          </div>

          {/* Arrow Input -> CPU */}
          <div className="flex items-center justify-center text-[#161616]" aria-hidden="true">
            <ArrowDown className="w-6 h-6 sm:hidden stroke-[3.2]" />
            <ArrowRight className="w-6 h-6 hidden sm:block stroke-[3.2]" />
          </div>

          {/* CPU center block */}
          <div className="w-full sm:flex-1 max-w-[330px] bg-[#FFDE38] border-[4px] border-[#161616] rounded-[14px] overflow-hidden">
            <div className="bg-[#161616] px-4 py-1.5 font-display font-extrabold text-[16px] text-[#FFDE38] text-left tracking-wide">
              CPU
            </div>
            <div className="p-3.5 flex flex-col gap-2.5">
              <div className="bg-white border-[3px] border-[#161616] rounded-[10px] px-3 py-2.5 font-display font-bold text-[15px] text-[#161616] text-center">
                Control unit
              </div>

              <div className="bg-white border-[3px] border-[#161616] rounded-[10px] px-3 py-2.5 font-display font-bold text-[15px] text-[#161616] text-center">
                Registers
              </div>

              <div>
                {readOnly ? (
                  <div className="w-full min-h-[48px] bg-[#FFF8E8] border-[3px] border-[#161616] rounded-[10px] px-3 py-2.5 flex items-center justify-center font-mono font-bold text-[17px] text-[#161616]">
                    {value.trim() ? value : 'Blank'}
                  </div>
                ) : (
                  <>
                    <label htmlFor={inputId} className="sr-only">
                      CPU unit abbreviation
                    </label>
                    <input
                      id={inputId}
                      type="text"
                      value={value}
                      onChange={(e) => onChange?.(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          onEnter?.();
                        }
                      }}
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={error ? `${inputId}-error` : undefined}
                      placeholder="Type answer"
                      autoComplete="off"
                      autoCapitalize="characters"
                      spellCheck={false}
                      className="brutal-focus w-full h-[52px] px-3 bg-white border-[3px] border-[#161616] rounded-[10px] text-center font-mono font-bold text-[18px] text-[#161616]"
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Arrow CPU -> Output */}
          <div className="flex items-center justify-center text-[#161616]" aria-hidden="true">
            <ArrowDown className="w-6 h-6 sm:hidden stroke-[3.2]" />
            <ArrowRight className="w-6 h-6 hidden sm:block stroke-[3.2]" />
          </div>

          {/* Output block */}
          <div className="w-full sm:w-[118px] min-h-[58px] bg-[#FF85B5] border-[3px] border-[#161616] rounded-[12px] px-4 py-3 flex items-center justify-center font-display font-extrabold text-[16px] text-[#161616]">
            Output
          </div>
        </div>

        {/* Bidirectional arrow CPU <-> Main memory */}
        <div className="flex items-center justify-center gap-1 py-2.5 text-[#161616]" aria-hidden="true">
          <ArrowUp className="w-5 h-5 stroke-[3.2]" />
          <ArrowDown className="w-5 h-5 stroke-[3.2]" />
        </div>

        {/* Main memory block */}
        <div className="flex justify-center">
          <div className="w-full sm:w-[220px] min-h-[58px] bg-[#C3ACFF] border-[3px] border-[#161616] rounded-[12px] px-4 py-3 flex items-center justify-center font-display font-extrabold text-[16px] text-[#161616]">
            Main memory
          </div>
        </div>

        {!readOnly && error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-4 brutal-card-sm text-[15px] font-extrabold text-[#161616] bg-[#FF85B5] px-4 py-2.5 m-0"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
