import assert from 'node:assert/strict';
import test from 'node:test';
import { getFolderById, getTestById } from '../data/tests';
import { gradeQuiz } from './grading';

test('DPP 1 ( Data types and Operator) metadata matches exact user spec', () => {
  const folder = getFolderById('c-programming');
  assert.ok(folder);
  assert.equal(folder.name, 'C Programming');

  const dpp = getTestById('dpp-1-data-types-and-operator');
  assert.ok(dpp);
  assert.equal(dpp.title, 'DPP 1 ( Data types and Operator)');
  assert.equal(dpp.folderId, 'c-programming');
  assert.equal(dpp.kind, 'dpp');
  assert.equal(dpp.theme, 'y2k');
  assert.equal(dpp.hideExplanations, true);
  assert.equal(
    dpp.solutionVideoUrl,
    'https://drive.google.com/file/d/1Kjqu47KCKEAGLF3GdJNQJtizzqTfojGm/view?usp=drivesdk'
  );
  assert.equal(dpp.questions.length, 8);
  assert.equal(dpp.maxScore, 8);
});

test('DPP 1 perfect submission scores 8/8 with empty explanations', () => {
  const dpp = getTestById('dpp-1-data-types-and-operator');
  assert.ok(dpp);

  const grading = gradeQuiz(
    {
      Q1: 'D',
      Q2: 'A',
      Q3: '1',
      Q4: '1',
      Q5: 'B',
      Q6: 'C',
      Q7: 'D',
      Q8: '2017',
    },
    dpp.questions
  );

  assert.equal(grading.totalScore, 8);
  assert.equal(grading.maxScore, 8);
  assert.equal(grading.percentage, 100);
  for (const r of grading.results) {
    assert.equal(r.status, 'Correct');
    assert.equal(r.explanation, '');
  }
});

test('DPP 1 blank submission scores 0/8', () => {
  const dpp = getTestById('dpp-1-data-types-and-operator');
  assert.ok(dpp);

  const grading = gradeQuiz({}, dpp.questions);
  assert.equal(grading.totalScore, 0);
  assert.equal(grading.maxScore, 8);
  assert.equal(grading.percentage, 0);
});
