import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeSyllabusLeaderboard,
  computeTestLeaderboard,
  createDocId,
  validateBlueprintDisplayName,
} from './leaderboards';
import { BLUEPRINT_LIMITS, RoadmapLecture, RoadmapSubject, TestScore, UserProfile, UserProgress } from '../types/platform';
import { TestDefinition } from '../data/tests/types';

const PROFILES: UserProfile[] = [
  { uid: 'u1', displayName: 'Aarav', avatarType: 'preset', presetId: 'panda', visibility: 'cohort' },
  { uid: 'u2', displayName: 'Diya', avatarType: 'preset', presetId: 'fox', visibility: 'cohort' },
  { uid: 'u3', displayName: 'Kabir', avatarType: 'preset', presetId: 'cat', visibility: 'cohort' },
  { uid: 'u4', displayName: 'Meera', avatarType: 'preset', presetId: 'frog', visibility: 'cohort' },
];

const TESTS: TestDefinition[] = [
  { id: 'basic-c-test', folderId: 'folder-2', kind: 'test', title: 'basic c test', description: '', maxScore: 33, questions: [], accent: 'yellow' },
  { id: 'c-dpp-1', folderId: 'c-programming', kind: 'dpp', title: 'DPP 1', description: '', maxScore: 17, questions: [], accent: 'mint' },
];

test('computeTestLeaderboard sums cumulative marks and handles ties and gaps', () => {
  const scores: TestScore[] = [
    { id: 'basic-c-test_u1', uid: 'u1', testId: 'basic-c-test', folderId: 'folder-2', score: 25, maxScore: 33, percentage: 75.8, visibility: 'cohort', submittedAtIso: '2026-12-26T10:00:00Z' },
    { id: 'c-dpp-1_u1', uid: 'u1', testId: 'c-dpp-1', folderId: 'c-programming', score: 15, maxScore: 17, percentage: 88.2, visibility: 'cohort', submittedAtIso: '2026-12-26T11:00:00Z' },
    { id: 'basic-c-test_u2', uid: 'u2', testId: 'basic-c-test', folderId: 'folder-2', score: 30, maxScore: 33, percentage: 90.9, visibility: 'cohort', submittedAtIso: '2026-12-26T09:00:00Z' },
    { id: 'c-dpp-1_u2', uid: 'u2', testId: 'c-dpp-1', folderId: 'c-programming', score: 10, maxScore: 17, percentage: 58.8, visibility: 'cohort', submittedAtIso: '2026-12-26T12:00:00Z' },
    { id: 'basic-c-test_u3', uid: 'u3', testId: 'basic-c-test', folderId: 'folder-2', score: 20, maxScore: 33, percentage: 60.6, visibility: 'cohort', submittedAtIso: '2026-12-26T10:00:00Z' },
  ];

  const rows = computeTestLeaderboard(PROFILES, scores, TESTS);
  assert.equal(rows.length, 4);
  assert.equal(rows[0].totalScore, 40);
  assert.equal(rows[1].totalScore, 40);
  assert.equal(rows[0].rank, 1);
  assert.equal(rows[1].rank, 1);
  assert.equal(rows[0].gapFromLeader, 0);
  assert.equal(rows[2].uid, 'u3');
  assert.equal(rows[2].rank, 3);
  assert.equal(rows[2].gapFromLeader, 20);
  assert.equal(rows[3].uid, 'u4');
  assert.equal(rows[3].totalScore, 0);
  assert.equal(rows[3].testsAttempted, 0);
});

test('computeTestLeaderboard supports single-test filtering', () => {
  const scores: TestScore[] = [
    { id: 'basic-c-test_u1', uid: 'u1', testId: 'basic-c-test', folderId: 'folder-2', score: 25, maxScore: 33, percentage: 75.8, visibility: 'cohort', submittedAtIso: '2026-12-26T10:00:00Z' },
    { id: 'basic-c-test_u2', uid: 'u2', testId: 'basic-c-test', folderId: 'folder-2', score: 30, maxScore: 33, percentage: 90.9, visibility: 'cohort', submittedAtIso: '2026-12-26T09:00:00Z' },
    { id: 'c-dpp-1_u1', uid: 'u1', testId: 'c-dpp-1', folderId: 'c-programming', score: 17, maxScore: 17, percentage: 100, visibility: 'cohort', submittedAtIso: '2026-12-26T11:00:00Z' },
  ];

  const rows = computeTestLeaderboard(PROFILES, scores, TESTS, 'basic-c-test');
  assert.equal(rows[0].uid, 'u2');
  assert.equal(rows[0].totalScore, 30);
  assert.equal(rows[0].maxPossibleScore, 33);
  assert.equal(rows[1].uid, 'u1');
  assert.equal(rows[1].totalScore, 25);
});

test('computeSyllabusLeaderboard calculates percentages and ignores deleted lecture IDs', () => {
  const subjects: RoadmapSubject[] = [
    { id: 's1', title: 'C Programming', description: '', order: 0, visibility: 'cohort', createdBy: 'admin' },
    { id: 's2', title: 'DSA', description: '', order: 1, visibility: 'cohort', createdBy: 'admin' },
  ];
  const lectures: RoadmapLecture[] = [
    { id: 'l1', subjectId: 's1', chapterId: 'c1', title: 'Lec 1', order: 0, visibility: 'cohort', createdBy: 'admin' },
    { id: 'l2', subjectId: 's1', chapterId: 'c1', title: 'Lec 2', order: 1, visibility: 'cohort', createdBy: 'admin' },
    { id: 'l3', subjectId: 's2', chapterId: 'c2', title: 'Lec 3', order: 0, visibility: 'cohort', createdBy: 'admin' },
    { id: 'l4', subjectId: 's2', chapterId: 'c2', title: 'Lec 4', order: 1, visibility: 'cohort', createdBy: 'admin' },
  ];
  const progress: UserProgress[] = [
    { uid: 'u1', completedLectureIds: ['l1', 'l2', 'deleted-lec'], visibility: 'cohort' },
    { uid: 'u2', completedLectureIds: ['l1', 'l2', 'l3'], visibility: 'cohort' },
  ];

  const rows = computeSyllabusLeaderboard(PROFILES, progress, subjects, lectures);
  assert.equal(rows[0].uid, 'u2');
  assert.equal(rows[0].percentage, 75);
  assert.equal(rows[0].completedCount, 3);
  assert.equal(rows[1].uid, 'u1');
  assert.equal(rows[1].percentage, 50);
  assert.equal(rows[1].subjectBreakdown[0].percentage, 100);
  assert.equal(rows[1].subjectBreakdown[1].percentage, 0);
  assert.equal(rows[1].gapFromLeader, 25);
});

test('createDocId and validateBlueprintDisplayName match blueprint constraints', () => {
  const id = createDocId('lec', 'Pointers & Arrays (Part 1)!');
  assert.ok(BLUEPRINT_LIMITS.ID_PATTERN.test(id));
  assert.ok(id.length <= 64);

  assert.equal(validateBlueprintDisplayName('   ').valid, false);
  assert.equal(validateBlueprintDisplayName('A'.repeat(41)).valid, false);
  assert.equal(validateBlueprintDisplayName('  Panda King  ').trimmed, 'Panda King');
});
