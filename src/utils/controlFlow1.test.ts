import assert from 'node:assert/strict';
import test from 'node:test';
import { getFolderById, getTestById } from '../data/tests';
import { gradeQuiz } from './grading';

test('Control Flow Statement: 1 metadata matches exact user spec', () => {
  const folder = getFolderById('c-programming');
  assert.ok(folder);
  assert.equal(folder.name, 'C Programming');

  const dpp = getTestById('control-flow-statement-1');
  assert.ok(dpp);
  assert.equal(dpp.title, 'Control Flow Statement: 1');
  assert.equal(dpp.folderId, 'c-programming');
  assert.equal(dpp.kind, 'dpp');
  assert.equal(dpp.theme, 'newspaper');
  assert.equal(dpp.hideExplanations, true);
  assert.equal(
    dpp.solutionVideoUrl,
    'https://drive.google.com/file/d/1uV1duuica04ovSiRf-n991fsrQ4LcRkk/view?usp=drivesdk'
  );
  assert.equal(dpp.questions.length, 8);
  assert.equal(dpp.maxScore, 8);
});

test('Control Flow Statement: 1 perfect submission scores 8/8 including negative integer -4', () => {
  const dpp = getTestById('control-flow-statement-1');
  assert.ok(dpp);

  const grading = gradeQuiz(
    {
      Q1: 'A',
      Q2: 'B',
      Q3: 'B',
      Q4: '22',
      Q5: '-4',
      Q6: '38',
      Q7: 'A',
      Q8: 'C',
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

test('Control Flow Statement: 1 blank submission scores 0/8', () => {
  const dpp = getTestById('control-flow-statement-1');
  assert.ok(dpp);

  const grading = gradeQuiz({}, dpp.questions);
  assert.equal(grading.totalScore, 0);
  assert.equal(grading.maxScore, 8);
  assert.equal(grading.percentage, 0);
});
