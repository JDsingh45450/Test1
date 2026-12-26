import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_SCORE, QUESTIONS } from '../data/questions';
import {
  gradeQuestion,
  gradeQuiz,
  normalizeTextForConcepts,
  roundPercentage,
  validateFillInput,
  validateLearnerName,
} from './grading';
import { parseSavedAttempt } from './storage';
import { RawAnswersMap } from '../types/quiz';

function perfectAnswers(): RawAnswersMap {
  return {
    Q1: 'ALU',
    Q2: {
      i: 'Modified Source Program',
      ii: 'Relocatable Machine Code',
      iii: 'Target Machine Code',
      iv: 'Memory',
      v: 'Executable Code',
    },
    Q3: 'C supports pointer arithmetic to move through arrays.',
    Q4: {
      'row-1': 'A',
      'row-2': 'C',
      'row-3': 'D',
      'row-4': 'B',
      'row-5': 'A',
      'row-6': 'C',
    },
    Q5: {
      i: 'argc',
      ii: '1',
    },
    Q6: 'Declarative, arithmetic, I/O, control',
    Q7: 'D',
    Q8: ['D', 'A', 'B'],
    Q9: 'B',
    Q10: 'C',
    Q11: ['B', 'D', 'A'],
    Q12: '19',
    Q13: ['C', 'B', 'A'],
    Q14: 'C',
    Q15: 'B',
    Q16: '3',
    Q17: 'seat',
    Q18: '19',
    Q19: 'C',
  };
}

test('total marks across all 19 questions equals 33', () => {
  assert.equal(QUESTIONS.length, 19);
  const sum = QUESTIONS.reduce((acc, q) => acc + q.marks, 0);
  assert.equal(sum, 33);
  assert.equal(MAX_SCORE, 33);
});

test('name validation trims and enforces 1..40 characters', () => {
  assert.equal(validateLearnerName('   ').valid, false);
  assert.equal(validateLearnerName('  Ada  ').valid, true);
  assert.equal(validateLearnerName('  Ada  ').trimmed, 'Ada');
  assert.equal(validateLearnerName('a'.repeat(40)).valid, true);
  assert.equal(validateLearnerName('a'.repeat(41)).valid, false);
});

test('fill-in validation rejects lists, commas, and internal spaces', () => {
  assert.deepEqual(validateFillInput('   ', 'word'), { valid: true, empty: true, normalized: '' });
  assert.equal(validateFillInput('  ALU  ', 'word').normalized, 'alu');
  assert.equal(validateFillInput('ALU, CPU', 'word').error, 'Enter one word');
  assert.equal(validateFillInput('a b', 'word').error, 'Enter one word');
  assert.equal(validateFillInput('123', 'word').error, 'Enter one word');

  assert.deepEqual(validateFillInput('', 'integer'), { valid: true, empty: true, normalized: '' });
  assert.equal(validateFillInput('  19 ', 'integer').normalized, '19');
  assert.equal(validateFillInput('10, 20', 'integer').error, 'Enter one number');
  assert.equal(validateFillInput('1 0', 'integer').error, 'Enter one number');
  assert.equal(validateFillInput('3.5', 'integer').error, 'Enter one number');
  assert.equal(validateFillInput('ten', 'integer').error, 'Enter one number');
  assert.equal(validateFillInput('  Modified   Source Program  ', 'phrase').normalized, 'modified source program');
});

test('Q2 pipeline blanks normalize case and spacing and score independently', () => {
  const q2 = QUESTIONS.find((q) => q.id === 'Q2')!;
  const res = gradeQuestion(q2, {
    Q2: {
      i: '  modified   source program ',
      ii: 'relocatable machine code',
      iii: 'wrong',
      iv: 'memory',
    },
  });
  assert.equal(res.earned, 3);
  assert.equal(res.max, 5);
  assert.equal(res.status, 'Partial');
});

test('Q5 annotated code diagram scores both blanks independently', () => {
  const q5 = QUESTIONS.find((q) => q.id === 'Q5')!;
  const partial = gradeQuestion(q5, { Q5: { i: 'ARGC', ii: 'wrong' } });
  assert.equal(partial.earned, 1);
  assert.equal(partial.max, 2);
  assert.equal(partial.status, 'Partial');

  const full = gradeQuestion(q5, { Q5: { i: 'argc', ii: '1' } });
  assert.equal(full.earned, 2);
  assert.equal(full.status, 'Correct');
});

test('perfect run scores 33 / 33 (100.0%)', () => {
  const result = gradeQuiz(perfectAnswers());
  assert.equal(result.totalScore, 33);
  assert.equal(result.maxScore, 33);
  assert.equal(result.percentage, 100);
  assert.ok(result.results.every((r) => r.status === 'Correct'));
});

test('blank run scores 0 / 33 (0.0%) with all Unanswered', () => {
  const result = gradeQuiz({});
  assert.equal(result.totalScore, 0);
  assert.equal(result.maxScore, 33);
  assert.equal(result.percentage, 0);
  assert.ok(result.results.every((r) => r.status === 'Unanswered'));
});

test('Q3 short answer rules and examples', () => {
  const q3 = QUESTIONS.find((q) => q.id === 'Q3')!;
  assert.equal(gradeQuestion(q3, { Q3: 'C supports pointers' }).earned, 1);
  assert.equal(gradeQuestion(q3, { Q3: 'C supports pointer arithmetic' }).earned, 2);
  assert.equal(gradeQuestion(q3, { Q3: 'Functions and loops' }).earned, 0);
  assert.equal(gradeQuestion(q3, { Q3: 'Pointers, pointers' }).earned, 1);
  // Arithmetic without pointer earns 0.
  assert.equal(gradeQuestion(q3, { Q3: 'Arithmetic and address calculations' }).earned, 0);
  // Alias check: pointer maths
  const maths = gradeQuestion(q3, { Q3: 'A pointer uses pointer maths' });
  assert.equal(maths.earned, 2);
  assert.deepEqual(maths.missingConcepts, []);
});

test('Q6 short answer rules and I/O normalization', () => {
  const q6 = QUESTIONS.find((q) => q.id === 'Q6')!;
  assert.equal(normalizeTextForConcepts('I/O and control'), 'io and control');

  const four = gradeQuestion(q6, { Q6: 'Declarative, arithmetic, I/O, control' });
  assert.equal(four.earned, 4);
  assert.equal(four.status, 'Correct');
  assert.deepEqual(four.missingConcepts, []);

  const two = gradeQuestion(q6, { Q6: 'Input, output, arithmetic' });
  assert.equal(two.earned, 2);
  assert.equal(two.status, 'Partial');
  assert.deepEqual(two.missingConcepts, ['Declaration', 'Control']);
});

test('Q7 shows playful byte-trap note ONLY when A is chosen', () => {
  const q7 = QUESTIONS.find((q) => q.id === 'Q7')!;
  const choseA = gradeQuestion(q7, { Q7: 'A' });
  assert.equal(choseA.earned, 0);
  assert.equal(
    choseA.explanation,
    'The byte trap got you! Four is the size in bytes. The question asked for bits.'
  );
  const choseB = gradeQuestion(q7, { Q7: 'B' });
  assert.equal(
    choseB.explanation,
    'Multiply 4 bytes by 8 bits per byte to get 32 bits. The size of int depends on the system.'
  );
});

test('multiple select awards zero for incomplete or extra selections', () => {
  const q8 = QUESTIONS.find((q) => q.id === 'Q8')!;
  assert.equal(gradeQuestion(q8, { Q8: ['A', 'B'] }).earned, 0);
  assert.equal(gradeQuestion(q8, { Q8: ['A', 'B', 'C', 'D'] }).earned, 0);
  assert.equal(gradeQuestion(q8, { Q8: ['B', 'D', 'A'] }).earned, 1);
});

test('percentage rounds to one decimal place', () => {
  assert.equal(roundPercentage(28, 33), 84.8);
  assert.equal(roundPercentage(1, 3), 33.3);
  assert.equal(roundPercentage(2, 3), 66.7);
});

test('parseSavedAttempt rejects malformed data and clamps view for submitted', () => {
  assert.equal(parseSavedAttempt(null), null);
  assert.equal(parseSavedAttempt('{bad'), null);
  const lockedOlder = parseSavedAttempt(
    JSON.stringify({
      version: 1,
      name: 'Ada',
      startTime: '2026-01-01T00:00:00Z',
      currentQuestionIndex: 5,
      currentSubpartIndex: 0,
      view: 'quiz',
      rawAnswers: {},
      status: 'submitted',
    })
  );
  assert.ok(lockedOlder);
  assert.equal(lockedOlder.view, 'results');
  assert.equal(lockedOlder.status, 'submitted');

  const submitted = parseSavedAttempt(
    JSON.stringify({
      version: 1,
      quizRevision: 2,
      name: 'Ada',
      startTime: '2026-01-01T00:00:00Z',
      currentQuestionIndex: 5,
      currentSubpartIndex: 0,
      view: 'quiz',
      rawAnswers: {},
      status: 'submitted',
    })
  );
  assert.ok(submitted);
  assert.equal(submitted.view, 'results');
});
