import {
  ChoiceOption,
  ConceptRule,
  FillInputType,
  GradeStatus,
  GradedQuestionResult,
  GradedSubpart,
  GradingSummary,
  Question,
  RawAnswersMap,
} from '../types/quiz';
import { MAX_SCORE, QUESTIONS } from '../data/questions';

export function validateLearnerName(raw: string): { valid: boolean; trimmed: string; error?: string } {
  const trimmed = raw.trim();
  if (trimmed.length < 1) {
    return { valid: false, trimmed, error: 'Enter your name (1 to 40 characters).' };
  }
  if (trimmed.length > 40) {
    return { valid: false, trimmed, error: 'Keep your name to 40 characters or fewer.' };
  }
  return { valid: true, trimmed };
}

export function validateFillInput(
  raw: string,
  inputType: FillInputType
): { valid: boolean; empty: boolean; normalized: string; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { valid: true, empty: true, normalized: '' };
  }

  if (inputType === 'word') {
    if (!/^[A-Za-z]+$/.test(trimmed)) {
      return {
        valid: false,
        empty: false,
        normalized: trimmed.toLowerCase(),
        error: 'Enter one word',
      };
    }
    return { valid: true, empty: false, normalized: trimmed.toLowerCase() };
  }

  if (inputType === 'phrase') {
    const collapsed = trimmed.replace(/\s+/g, ' ').toLowerCase();
    return { valid: true, empty: false, normalized: collapsed };
  }

  // integer
  if (!/^-?\d+$/.test(trimmed)) {
    return {
      valid: false,
      empty: false,
      normalized: trimmed,
      error: 'Enter one number',
    };
  }
  return { valid: true, empty: false, normalized: String(parseInt(trimmed, 10)) };
}

export function normalizeTextForConcepts(raw: string): string {
  // Normalize I/O to io before punctuation removal so Q6 matches I/O and i/o reliably.
  return raw
    .toLowerCase()
    .replace(/\bi\s*\/\s*o\b/g, 'io')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesAnyAlias(normalizedText: string, aliases: string[]): boolean {
  if (!normalizedText) return false;
  return aliases.some((alias) => {
    const normalizedAlias = normalizeTextForConcepts(alias);
    if (!normalizedAlias) return false;
    const pattern = new RegExp(`(?:^| )${escapeRegex(normalizedAlias)}(?: |$)`);
    return pattern.test(normalizedText);
  });
}

function matchConcepts(
  raw: string,
  concepts: ConceptRule[]
): { matched: ConceptRule[]; missing: ConceptRule[]; normalized: string } {
  const normalized = normalizeTextForConcepts(raw);
  const matched: ConceptRule[] = [];
  const missing: ConceptRule[] = [];
  for (const concept of concepts) {
    if (matchesAnyAlias(normalized, concept.aliases)) {
      matched.push(concept);
    } else {
      missing.push(concept);
    }
  }
  return { matched, missing, normalized };
}

export function deriveStatus(earned: number, max: number, isBlank: boolean): GradeStatus {
  if (isBlank) return 'Unanswered';
  if (earned >= max && max > 0) return 'Correct';
  if (earned > 0) return 'Partial';
  return 'Incorrect';
}

function formatOption(options: ChoiceOption[], key: string | undefined): string {
  if (!key) return 'No answer';
  const match = options.find((opt) => opt.key === key);
  return match ? `${match.key}) ${match.label}` : key;
}

function formatMultipleOptions(options: ChoiceOption[], keys: string[]): string {
  if (keys.length === 0) return 'No answer';
  const sorted = [...keys].sort();
  return sorted.map((k) => formatOption(options, k)).join('; ');
}

function getStringMap(raw: RawAnswersMap, id: string): Record<string, string> {
  const val = raw[id];
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    return val;
  }
  return {};
}

function getStringValue(raw: RawAnswersMap, id: string): string {
  const val = raw[id];
  return typeof val === 'string' ? val : '';
}

function getStringArray(raw: RawAnswersMap, id: string): string[] {
  const val = raw[id];
  return Array.isArray(val) ? val : [];
}

export function gradeQuestion(question: Question, rawAnswers: RawAnswersMap): GradedQuestionResult {
  switch (question.kind) {
    case 'diagram_single_fill':
    case 'fill_in': {
      const raw = getStringValue(rawAnswers, question.id);
      const check = validateFillInput(raw, question.inputType);
      const isBlank = check.empty;
      const expectedNormalized =
        question.inputType === 'word'
          ? question.answer.trim().toLowerCase()
          : String(parseInt(question.answer.trim(), 10));
      const isCorrect = !isBlank && check.valid && check.normalized === expectedNormalized;
      const earned = isCorrect ? question.marks : 0;
      const submittedDisplay = isBlank ? 'No answer' : raw;
      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        code: question.code,
        command: question.command,
        submittedDisplay,
        correctDisplay: question.answer,
        earned,
        max: question.marks,
        status: deriveStatus(earned, question.marks, isBlank),
        explanation: question.explanation,
      };
    }

    case 'diagram_pipeline': {
      const stepMap = getStringMap(rawAnswers, question.id);
      let totalEarned = 0;
      let anyAnswered = false;
      const subparts: GradedSubpart[] = question.steps.map((step) => {
        const raw = typeof stepMap[step.id] === 'string' ? stepMap[step.id] : '';
        const check = validateFillInput(raw, 'phrase');
        const isBlank = check.empty;
        if (!isBlank) anyAnswered = true;
        const expected = step.answer.trim().replace(/\s+/g, ' ').toLowerCase();
        const isCorrect = !isBlank && check.valid && check.normalized === expected;
        const earned = isCorrect ? step.marks : 0;
        totalEarned += earned;
        return {
          id: step.id,
          label: `Blank (${step.label})`,
          promptContext: step.promptContext,
          submittedDisplay: isBlank ? 'No answer' : raw,
          correctDisplay: step.answer,
          earned,
          max: step.marks,
          status: deriveStatus(earned, step.marks, isBlank),
          explanation: step.explanation,
        };
      });
      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        submittedDisplay: anyAnswered
          ? subparts.map((s) => `(${s.id}): ${s.submittedDisplay}`).join(' · ')
          : 'No answer',
        correctDisplay: question.steps.map((s) => `(${s.id}): ${s.answer}`).join(' · '),
        earned: totalEarned,
        max: question.marks,
        status: deriveStatus(totalEarned, question.marks, !anyAnswered),
        explanation: 'All five blanks belong to the C compilation and execution pipeline.',
        subparts,
      };
    }

    case 'code_diagram_fills': {
      const map = getStringMap(rawAnswers, question.id);
      let totalEarned = 0;
      let anyAnswered = false;
      const subparts: GradedSubpart[] = question.annotations.map((ann) => {
        const raw = typeof map[ann.id] === 'string' ? map[ann.id] : '';
        const check = validateFillInput(raw, ann.inputType);
        const isBlank = check.empty;
        if (!isBlank) anyAnswered = true;
        const expectedCheck = validateFillInput(ann.answer, ann.inputType);
        const isCorrect = !isBlank && check.valid && check.normalized === expectedCheck.normalized;
        const earned = isCorrect ? ann.marks : 0;
        totalEarned += earned;
        return {
          id: ann.id,
          label: `Blank (${ann.label})`,
          promptContext: `${ann.lineLabel}  →  ${ann.prefix} ___ ${ann.suffix}`.trim(),
          submittedDisplay: isBlank ? 'No answer' : raw,
          correctDisplay: ann.answer,
          earned,
          max: ann.marks,
          status: deriveStatus(earned, ann.marks, isBlank),
          explanation: ann.explanation,
        };
      });
      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        code: question.codeLines.join('\n'),
        submittedDisplay: anyAnswered
          ? subparts.map((s) => `(${s.id}): ${s.submittedDisplay}`).join(' · ')
          : 'No answer',
        correctDisplay: question.annotations.map((a) => `(${a.id}): ${a.answer}`).join(' · '),
        earned: totalEarned,
        max: question.marks,
        status: deriveStatus(totalEarned, question.marks, !anyAnswered),
        explanation: 'Both blanks refer to the main() signature and exit return code.',
        subparts,
      };
    }

    case 'short_answer': {
      const raw = getStringValue(rawAnswers, question.id);
      const isBlank = raw.trim() === '';
      const { matched, missing } = matchConcepts(raw, question.concepts);

      let earned = 0;
      let matchedConcepts: string[] = [];
      let missingConcepts: string[] = [];

      if (question.shortAnswerId === 'Q3') {
        const hasPointer = matched.some((c) => c.id === 'pointer');
        const hasArithmetic = matched.some((c) => c.id === 'pointer_arithmetic');
        if (hasPointer) {
          earned = 1 + (hasArithmetic ? 1 : 0);
          matchedConcepts = matched.map((c) => c.label);
          missingConcepts = missing.map((c) => c.label);
        } else {
          // Rule: No pointer match earns 0 even if arithmetic is present.
          earned = 0;
          matchedConcepts = [];
          missingConcepts = question.concepts.map((c) => c.label);
        }
      } else {
        // Q6: 1 mark per distinct matched category group.
        earned = Math.min(question.marks, matched.length);
        matchedConcepts = matched.map((c) => c.label);
        missingConcepts = missing.map((c) => c.label);
      }

      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        submittedDisplay: isBlank ? 'No answer' : raw,
        correctDisplay: question.modelAnswer,
        earned,
        max: question.marks,
        status: deriveStatus(earned, question.marks, isBlank),
        explanation: question.modelAnswer,
        matchedConcepts,
        missingConcepts,
      };
    }

    case 'binary_matrix': {
      const rowMap = getStringMap(rawAnswers, question.id);
      let totalEarned = 0;
      let anyAnswered = false;
      const subparts: GradedSubpart[] = question.rows.map((row, idx) => {
        const rawKey = typeof rowMap[row.id] === 'string' ? rowMap[row.id].trim() : '';
        const isBlank = rawKey === '';
        if (!isBlank) anyAnswered = true;
        const isCorrect = !isBlank && rawKey === row.answerKey;
        const earned = isCorrect ? row.marks : 0;
        totalEarned += earned;
        return {
          id: row.id,
          label: `Part ${idx + 1}: ${row.valueLabel}`,
          promptContext: `8-bit two's complement for ${row.valueLabel}`,
          options: row.options,
          submittedDisplay: isBlank ? 'No answer' : formatOption(row.options, rawKey),
          correctDisplay: formatOption(row.options, row.answerKey),
          earned,
          max: row.marks,
          status: deriveStatus(earned, row.marks, isBlank),
          explanation: isCorrect
            ? `Correct 8-bit two's complement for ${row.valueLabel}.`
            : `Expected ${formatOption(row.options, row.answerKey)} for ${row.valueLabel}.`,
        };
      });
      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        submittedDisplay: anyAnswered
          ? subparts.map((s) => `${s.label.replace('Part ', '#')}: ${s.submittedDisplay}`).join(' · ')
          : 'No answer',
        correctDisplay: question.rows
          .map((r) => `${r.valueLabel}: ${formatOption(r.options, r.answerKey)}`)
          .join(' · '),
        earned: totalEarned,
        max: question.marks,
        status: deriveStatus(totalEarned, question.marks, !anyAnswered),
        explanation: question.explanation,
        subparts,
      };
    }

    case 'single_choice': {
      const selectedKey = getStringValue(rawAnswers, question.id).trim();
      const isBlank = selectedKey === '';
      const isCorrect = !isBlank && selectedKey === question.answerKey;
      const earned = isCorrect ? question.marks : 0;
      const explanation =
        question.specialWrongNote && selectedKey === question.specialWrongNote.choiceKey
          ? question.specialWrongNote.message
          : question.explanation;
      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        code: question.code,
        options: question.options,
        submittedDisplay: isBlank ? 'No answer' : formatOption(question.options, selectedKey),
        correctDisplay: formatOption(question.options, question.answerKey),
        earned,
        max: question.marks,
        status: deriveStatus(earned, question.marks, isBlank),
        explanation,
      };
    }

    case 'multi_select': {
      const rawSelected = getStringArray(rawAnswers, question.id);
      const uniqueSelected = Array.from(new Set(rawSelected)).sort();
      const isBlank = uniqueSelected.length === 0;
      const expectedSorted = Array.from(new Set(question.answerKeys)).sort();
      const isExactMatch =
        uniqueSelected.length === expectedSorted.length &&
        uniqueSelected.every((val, idx) => val === expectedSorted[idx]);
      const earned = isExactMatch ? question.marks : 0;
      return {
        questionId: question.id,
        number: question.number,
        kind: question.kind,
        prompt: question.prompt,
        instruction: question.instruction,
        code: question.code,
        options: question.options,
        submittedDisplay: formatMultipleOptions(question.options, uniqueSelected),
        correctDisplay: formatMultipleOptions(question.options, expectedSorted),
        earned,
        max: question.marks,
        status: deriveStatus(earned, question.marks, isBlank),
        explanation: question.explanation,
      };
    }
  }
}

export function roundPercentage(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  return Math.round((score / maxScore) * 1000) / 10;
}

export function gradeQuiz(rawAnswers: RawAnswersMap, questions: Question[] = QUESTIONS): GradingSummary {
  const results = questions.map((q) => gradeQuestion(q, rawAnswers));
  const totalScore = results.reduce((sum, r) => sum + r.earned, 0);
  const maxScore = questions.reduce((sum, q) => sum + q.marks, 0) || MAX_SCORE;
  return {
    totalScore,
    maxScore,
    percentage: roundPercentage(totalScore, maxScore),
    results,
  };
}

export interface QuestionCompletionInfo {
  questionId: string;
  number: number;
  answeredParts: number;
  totalParts: number;
  isComplete: boolean;
  hasInvalidFormat: boolean;
  invalidMessage?: string;
}

export function getQuestionCompletion(
  question: Question,
  rawAnswers: RawAnswersMap
): QuestionCompletionInfo {
  switch (question.kind) {
    case 'diagram_single_fill':
    case 'fill_in': {
      const raw = getStringValue(rawAnswers, question.id);
      const check = validateFillInput(raw, question.inputType);
      return {
        questionId: question.id,
        number: question.number,
        answeredParts: check.empty ? 0 : 1,
        totalParts: 1,
        isComplete: !check.empty && check.valid,
        hasInvalidFormat: !check.empty && !check.valid,
        invalidMessage: check.error,
      };
    }
    case 'diagram_pipeline': {
      const map = getStringMap(rawAnswers, question.id);
      let answeredParts = 0;
      for (const step of question.steps) {
        const raw = typeof map[step.id] === 'string' ? map[step.id] : '';
        const check = validateFillInput(raw, 'phrase');
        if (!check.empty) answeredParts++;
      }
      return {
        questionId: question.id,
        number: question.number,
        answeredParts,
        totalParts: question.steps.length,
        isComplete: answeredParts === question.steps.length,
        hasInvalidFormat: false,
      };
    }
    case 'code_diagram_fills': {
      const map = getStringMap(rawAnswers, question.id);
      let answeredParts = 0;
      let hasInvalidFormat = false;
      let invalidMessage: string | undefined;
      for (const ann of question.annotations) {
        const raw = typeof map[ann.id] === 'string' ? map[ann.id] : '';
        const check = validateFillInput(raw, ann.inputType);
        if (!check.empty) answeredParts++;
        if (!check.empty && !check.valid) {
          hasInvalidFormat = true;
          invalidMessage = `Blank (${ann.label}): ${check.error}`;
        }
      }
      return {
        questionId: question.id,
        number: question.number,
        answeredParts,
        totalParts: question.annotations.length,
        isComplete: answeredParts === question.annotations.length && !hasInvalidFormat,
        hasInvalidFormat,
        invalidMessage,
      };
    }
    case 'binary_matrix': {
      const map = getStringMap(rawAnswers, question.id);
      let answeredParts = 0;
      for (const row of question.rows) {
        if (typeof map[row.id] === 'string' && map[row.id].trim() !== '') {
          answeredParts++;
        }
      }
      return {
        questionId: question.id,
        number: question.number,
        answeredParts,
        totalParts: question.rows.length,
        isComplete: answeredParts === question.rows.length,
        hasInvalidFormat: false,
      };
    }
    case 'short_answer': {
      const raw = getStringValue(rawAnswers, question.id);
      const answered = raw.trim().length > 0;
      return {
        questionId: question.id,
        number: question.number,
        answeredParts: answered ? 1 : 0,
        totalParts: 1,
        isComplete: answered,
        hasInvalidFormat: false,
      };
    }
    case 'single_choice': {
      const answered = getStringValue(rawAnswers, question.id).trim().length > 0;
      return {
        questionId: question.id,
        number: question.number,
        answeredParts: answered ? 1 : 0,
        totalParts: 1,
        isComplete: answered,
        hasInvalidFormat: false,
      };
    }
    case 'multi_select': {
      const answered = getStringArray(rawAnswers, question.id).length > 0;
      return {
        questionId: question.id,
        number: question.number,
        answeredParts: answered ? 1 : 0,
        totalParts: 1,
        isComplete: answered,
        hasInvalidFormat: false,
      };
    }
  }
}

export function getSubpartCount(question: Question): number {
  if (question.kind === 'binary_matrix') return question.rows.length;
  // Q2 and Q5 now show all blanks together in one big diagram.
  return 1;
}

export function formatMarksLabel(marks: number): string {
  return marks === 1 ? '1 mark' : `${marks} marks`;
}

export function formatSubmissionTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
