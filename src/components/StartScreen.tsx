import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Mascot } from './Mascot';
import { validateLearnerName } from '../utils/grading';

interface StartScreenProps {
  onStart: (trimmedName: string) => void;
  storageError?: string;
}

export function StartScreen({ onStart, storageError }: StartScreenProps) {
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [isWaving, setIsWaving] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isWaving) return;

    const result = validateLearnerName(nameInput);
    if (!result.valid) {
      setError(result.error ?? 'Enter your name (1 to 40 characters).');
      return;
    }

    setError(null);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onStart(result.trimmed);
      return;
    }

    setIsWaving(true);
    window.setTimeout(() => {
      onStart(result.trimmed);
    }, 360);
  };

  return (
    <main className="brutal-canvas min-h-screen w-full flex items-center justify-center px-[20px] py-8 overflow-x-hidden">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-[360px] flex flex-col gap-[16px]"
      >
        <Mascot glancingDown={isFocused || nameInput.length > 0} waving={isWaving} />

        {/* Comic speech-bubble label */}
        <div className="relative pt-1">
          <div
            aria-hidden="true"
            className="w-5 h-5 bg-white border-t-[4px] border-l-[4px] border-[#161616] rotate-45 absolute -top-1 left-1/2 -translate-x-1/2 z-10"
          />
          <label
            htmlFor="learner-name"
            className="relative block w-full bg-white border-[4px] border-[#161616] rounded-[14px] shadow-[6px_6px_0_0_#161616] px-4 py-3 text-center font-display font-extrabold text-[27px] leading-[1.1] tracking-tight text-[#161616]"
          >
            What&apos;s your name?
          </label>
        </div>

        <div className="w-full">
          <input
            id="learner-name"
            name="name"
            type="text"
            autoComplete="name"
            value={nameInput}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => {
              setNameInput(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? 'name-error' : undefined}
            className="brutal-input w-full h-[58px] px-4 text-[18px] font-bold text-[#161616]"
            placeholder="Your name"
            maxLength={60}
          />
          {error && (
            <p
              id="name-error"
              role="alert"
              className="mt-2.5 text-[14px] font-extrabold text-[#161616] bg-[#FF85B5] border-[3px] border-[#161616] rounded-[12px] shadow-[4px_4px_0_0_#161616] px-3.5 py-2"
            >
              {error}
            </p>
          )}
          {storageError && (
            <p
              role="alert"
              className="mt-2.5 text-[14px] font-extrabold text-[#161616] bg-[#FF85B5] border-[3px] border-[#161616] rounded-[12px] shadow-[4px_4px_0_0_#161616] px-3.5 py-2"
            >
              {storageError}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="brutal-btn brutal-focus w-full h-[58px] bg-[#FFDE38] text-[#161616] font-display font-extrabold text-[21px] flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Start</span>
          <ArrowRight className="w-6 h-6 stroke-[3]" aria-hidden="true" />
        </button>
      </form>
    </main>
  );
}
