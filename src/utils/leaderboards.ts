import {
  BLUEPRINT_LIMITS,
  RoadmapLecture,
  RoadmapSubject,
  TestScore,
  UserProfile,
  UserProgress,
} from '../types/platform';
import { TestDefinition } from '../data/tests/types';
import { roundPercentage } from './grading';

export interface TestLeaderboardRow {
  rank: number;
  uid: string;
  profile: UserProfile;
  totalScore: number;
  maxPossibleScore: number;
  percentage: number;
  testsAttempted: number;
  earliestSubmitMs: number;
  gapFromLeader: number;
  perTestScores: Record<string, TestScore>;
}

export interface SubjectProgressBreakdown {
  subjectId: string;
  title: string;
  completed: number;
  total: number;
  percentage: number;
}

export interface SyllabusLeaderboardRow {
  rank: number;
  uid: string;
  profile: UserProfile;
  completedCount: number;
  totalLectures: number;
  percentage: number;
  gapFromLeader: number;
  subjectBreakdown: SubjectProgressBreakdown[];
}

function getSubmitMs(iso?: string, fallback?: unknown): number {
  if (iso) {
    const t = Date.parse(iso);
    if (!Number.isNaN(t)) return t;
  }
  if (fallback && typeof fallback === 'object' && 'toMillis' in fallback) {
    const fn = (fallback as { toMillis?: () => number }).toMillis;
    if (typeof fn === 'function') return fn();
  }
  return Number.MAX_SAFE_INTEGER;
}

/**
 * Ranks cohort users either by cumulative official marks across all registered tests
 * or by a single test's marks when `selectedTestId` is provided.
 * Marks-only: never touches answers or full reports.
 */
export function computeTestLeaderboard(
  profiles: UserProfile[],
  scores: TestScore[],
  tests: TestDefinition[],
  selectedTestId?: string
): TestLeaderboardRow[] {
  const activeTests = selectedTestId
    ? tests.filter((t) => t.id === selectedTestId)
    : tests;
  const activeTestIds = new Set(activeTests.map((t) => t.id));
  const maxPossibleScore = activeTests.reduce((sum, t) => sum + t.maxScore, 0);

  const profileMap = new Map<string, UserProfile>();
  for (const profile of profiles) {
    profileMap.set(profile.uid, profile);
  }

  // Ensure users with scores still appear even if profile doc hasn't finished loading
  const scoresByUid = new Map<string, Record<string, TestScore>>();
  for (const score of scores) {
    if (!activeTestIds.has(score.testId)) continue;
    let map = scoresByUid.get(score.uid);
    if (!map) {
      map = {};
      scoresByUid.set(score.uid, map);
    }
    // First-attempt rule safeguard: keep earliest if duplicate ever existed
    const prev = map[score.testId];
    if (!prev || getSubmitMs(score.submittedAtIso, score.submittedAt) < getSubmitMs(prev.submittedAtIso, prev.submittedAt)) {
      map[score.testId] = score;
    }
  }

  const allUids = new Set<string>([
    ...profileMap.keys(),
    ...scoresByUid.keys(),
  ]);

  const rows: Omit<TestLeaderboardRow, 'rank' | 'gapFromLeader'>[] = [];
  for (const uid of allUids) {
    const profile: UserProfile = profileMap.get(uid) ?? {
      uid,
      displayName: 'Student',
      avatarType: 'preset',
      presetId: 'panda',
      visibility: 'cohort',
    };
    const perTest = scoresByUid.get(uid) ?? {};
    const entries = Object.values(perTest);
    const totalScore = Math.round(entries.reduce((sum, s) => sum + s.score, 0) * 100) / 100;
    const earliestSubmitMs =
      entries.length > 0
        ? Math.min(...entries.map((s) => getSubmitMs(s.submittedAtIso, s.submittedAt)))
        : Number.MAX_SAFE_INTEGER;
    const percentage = maxPossibleScore > 0 ? roundPercentage(totalScore, maxPossibleScore) : 0;

    rows.push({
      uid,
      profile,
      totalScore,
      maxPossibleScore,
      percentage,
      testsAttempted: entries.length,
      earliestSubmitMs,
      perTestScores: perTest,
    });
  }

  rows.sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    if (b.percentage !== a.percentage) return b.percentage - a.percentage;
    if (a.testsAttempted !== b.testsAttempted) return b.testsAttempted - a.testsAttempted;
    if (a.earliestSubmitMs !== b.earliestSubmitMs) return a.earliestSubmitMs - b.earliestSubmitMs;
    return a.profile.displayName.localeCompare(b.profile.displayName);
  });

  const leaderScore = rows.length > 0 ? rows[0].totalScore : 0;

  return rows.map((row, idx) => {
    const prev = idx > 0 ? rows[idx - 1] : undefined;
    const rank =
      prev && prev.totalScore === row.totalScore && prev.percentage === row.percentage
        ? (idx > 0 ? rows.findIndex((r) => r.totalScore === row.totalScore && r.percentage === row.percentage) + 1 : 1)
        : idx + 1;
    const gapFromLeader = Math.round((leaderScore - row.totalScore) * 100) / 100;
    return { ...row, rank, gapFromLeader };
  });
}

/**
 * Ranks cohort users by % of roadmap lectures completed, ignoring stale lecture IDs
 * that may have been deleted by admin.
 */
export function computeSyllabusLeaderboard(
  profiles: UserProfile[],
  progressList: UserProgress[],
  subjects: RoadmapSubject[],
  lectures: RoadmapLecture[]
): SyllabusLeaderboardRow[] {
  const validLectureIds = new Set(lectures.map((l) => l.id));
  const totalLectures = lectures.length;
  const sortedSubjects = [...subjects].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  const lecturesBySubject = new Map<string, string[]>();
  for (const subject of sortedSubjects) {
    lecturesBySubject.set(subject.id, []);
  }
  for (const lecture of lectures) {
    const list = lecturesBySubject.get(lecture.subjectId);
    if (list) list.push(lecture.id);
    else lecturesBySubject.set(lecture.subjectId, [lecture.id]);
  }

  const profileMap = new Map<string, UserProfile>();
  for (const profile of profiles) profileMap.set(profile.uid, profile);

  const progressMap = new Map<string, Set<string>>();
  for (const prog of progressList) {
    const filtered = new Set(prog.completedLectureIds.filter((id) => validLectureIds.has(id)));
    progressMap.set(prog.uid, filtered);
  }

  const allUids = new Set<string>([...profileMap.keys(), ...progressMap.keys()]);

  const rows: Omit<SyllabusLeaderboardRow, 'rank' | 'gapFromLeader'>[] = [];
  for (const uid of allUids) {
    const profile: UserProfile = profileMap.get(uid) ?? {
      uid,
      displayName: 'Student',
      avatarType: 'preset',
      presetId: 'panda',
      visibility: 'cohort',
    };
    const completedSet = progressMap.get(uid) ?? new Set<string>();
    const completedCount = completedSet.size;
    const percentage = totalLectures > 0 ? roundPercentage(completedCount, totalLectures) : 0;

    const subjectBreakdown: SubjectProgressBreakdown[] = sortedSubjects.map((subject) => {
      const subjectLectureIds = lecturesBySubject.get(subject.id) ?? [];
      const done = subjectLectureIds.reduce((sum, id) => sum + (completedSet.has(id) ? 1 : 0), 0);
      return {
        subjectId: subject.id,
        title: subject.title,
        completed: done,
        total: subjectLectureIds.length,
        percentage: subjectLectureIds.length > 0 ? roundPercentage(done, subjectLectureIds.length) : 0,
      };
    });

    rows.push({
      uid,
      profile,
      completedCount,
      totalLectures,
      percentage,
      subjectBreakdown,
    });
  }

  rows.sort((a, b) => {
    if (b.percentage !== a.percentage) return b.percentage - a.percentage;
    if (b.completedCount !== a.completedCount) return b.completedCount - a.completedCount;
    return a.profile.displayName.localeCompare(b.profile.displayName);
  });

  const leaderPct = rows.length > 0 ? rows[0].percentage : 0;

  return rows.map((row, idx) => {
    const rank =
      idx > 0 && rows[idx - 1].percentage === row.percentage && rows[idx - 1].completedCount === row.completedCount
        ? rows.findIndex((r) => r.percentage === row.percentage && r.completedCount === row.completedCount) + 1
        : idx + 1;
    const gapFromLeader = Math.round((leaderPct - row.percentage) * 10) / 10;
    return { ...row, rank, gapFromLeader };
  });
}

export function validateBlueprintDisplayName(raw: string): { valid: boolean; trimmed: string; error?: string } {
  const trimmed = raw.trim();
  if (trimmed.length < BLUEPRINT_LIMITS.DISPLAY_NAME_MIN) {
    return { valid: false, trimmed, error: 'Name must be at least 1 character.' };
  }
  if (trimmed.length > BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) {
    return { valid: false, trimmed, error: `Keep your name within ${BLUEPRINT_LIMITS.DISPLAY_NAME_MAX} characters.` };
  }
  return { valid: true, trimmed };
}

export function validateBoundedText(
  raw: string,
  maxLength: number,
  required = true,
  label = 'Text'
): { valid: boolean; trimmed: string; error?: string } {
  const trimmed = raw.trim();
  if (required && trimmed.length === 0) {
    return { valid: false, trimmed, error: `${label} cannot be empty.` };
  }
  if (trimmed.length > maxLength) {
    return { valid: false, trimmed, error: `${label} must be ${maxLength} characters or fewer.` };
  }
  return { valid: true, trimmed };
}

export function createDocId(prefix: string, label?: string): string {
  const base = (label ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24);
  const rand = Math.random().toString(36).slice(2, 8);
  const stamp = Date.now().toString(36);
  const raw = base ? `${prefix}-${base}-${stamp}${rand}` : `${prefix}-${stamp}${rand}`;
  return raw.slice(0, 64).replace(/[^a-zA-Z0-9_\-]/g, '-');
}
