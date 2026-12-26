import { QUIZ_REVISION, QUIZ_STORAGE_KEY } from '../data/questions';
import { SavedAttempt } from '../types/quiz';

export interface StorageReadResult {
  attempt: SavedAttempt | null;
  error?: string;
}

export interface StorageWriteResult {
  ok: boolean;
  blockedBySubmitted?: boolean;
  existingSubmitted?: SavedAttempt;
  error?: string;
}

export function parseSavedAttempt(raw: string | null): SavedAttempt | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedAttempt>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.version !== 1) return null;
    if (typeof parsed.name !== 'string' || parsed.name.trim().length < 1) return null;
    if (parsed.status !== 'in_progress' && parsed.status !== 'submitted') return null;
    if (!parsed.rawAnswers || typeof parsed.rawAnswers !== 'object') return null;
    const isSubmitted = parsed.status === 'submitted';
    const view =
      parsed.view === 'review' || parsed.view === 'results' || parsed.view === 'quiz'
        ? parsed.view
        : isSubmitted
          ? 'results'
          : 'quiz';
    return {
      version: 1,
      quizRevision: typeof parsed.quizRevision === 'number' ? parsed.quizRevision : QUIZ_REVISION,
      name: parsed.name,
      startTime: typeof parsed.startTime === 'string' ? parsed.startTime : new Date().toISOString(),
      currentQuestionIndex:
        typeof parsed.currentQuestionIndex === 'number' && parsed.currentQuestionIndex >= 0
          ? Math.min(18, Math.floor(parsed.currentQuestionIndex))
          : 0,
      currentSubpartIndex:
        typeof parsed.currentSubpartIndex === 'number' && parsed.currentSubpartIndex >= 0
          ? Math.floor(parsed.currentSubpartIndex)
          : 0,
      view: isSubmitted ? 'results' : view,
      rawAnswers: parsed.rawAnswers,
      status: parsed.status,
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : undefined,
      grading: parsed.grading,
    };
  } catch {
    return null;
  }
}

export function readAttempt(): StorageReadResult {
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return { attempt: null };
    return { attempt: parseSavedAttempt(raw) };
  } catch {
    return {
      attempt: null,
      error: 'Browser storage is unavailable. Your answers are only kept in memory for this session.',
    };
  }
}

export function writeAttempt(next: SavedAttempt): StorageWriteResult {
  // Always recheck saved status before writing so a second tab cannot overwrite a submitted attempt.
  let existing: SavedAttempt | null = null;
  try {
    existing = parseSavedAttempt(window.localStorage.getItem(QUIZ_STORAGE_KEY));
  } catch {
    return {
      ok: false,
      error: 'Could not save to browser storage. Your answers are kept in memory—do not close this tab.',
    };
  }

  if (existing && existing.status === 'submitted') {
    return {
      ok: false,
      blockedBySubmitted: true,
      existingSubmitted: existing,
    };
  }

  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(QUIZ_STORAGE_KEY, serialized);
    // Verify write took effect.
    const verified = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (verified !== serialized) {
      return {
        ok: false,
        error: 'Could not verify the saved attempt in browser storage. Your answers are preserved in memory.',
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Saving failed because browser storage is full or blocked. Your answers are preserved in memory.',
    };
  }
}
