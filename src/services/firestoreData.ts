import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  BLUEPRINT_LIMITS,
  RoadmapChapter,
  RoadmapLecture,
  RoadmapSubject,
  TestAttempt,
  TestScore,
  UserProfile,
  UserProgress,
} from '../types/platform';
import { GradingSummary, RawAnswersMap } from '../types/quiz';
import { createDocId, validateBoundedText } from '../utils/leaderboards';

function toIso(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof val === 'object' && 'toDate' in val) {
    const fn = (val as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') {
      try {
        return fn().toISOString();
      } catch {
        return new Date().toISOString();
      }
    }
  }
  return new Date().toISOString();
}

export interface CohortSnapshot {
  profiles: UserProfile[];
  scores: TestScore[];
  progressList: UserProgress[];
  subjects: RoadmapSubject[];
  chapters: RoadmapChapter[];
  lectures: RoadmapLecture[];
}

export async function fetchCohortSnapshot(): Promise<CohortSnapshot> {
  const [usersSnap, scoresSnap, progressSnap, subjectsSnap, chaptersSnap, lecturesSnap] =
    await Promise.all([
      getDocs(query(collection(db, 'users'), where('visibility', '==', 'cohort'), limit(100))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, 'users')
      ),
      getDocs(query(collection(db, 'scores'), where('visibility', '==', 'cohort'), limit(500))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, 'scores')
      ),
      getDocs(query(collection(db, 'progress'), where('visibility', '==', 'cohort'), limit(100))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, 'progress')
      ),
      getDocs(query(collection(db, 'roadmapSubjects'), where('visibility', '==', 'cohort'), limit(100))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, 'roadmapSubjects')
      ),
      getDocs(query(collection(db, 'roadmapChapters'), where('visibility', '==', 'cohort'), limit(300))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, 'roadmapChapters')
      ),
      getDocs(query(collection(db, 'roadmapLectures'), where('visibility', '==', 'cohort'), limit(500))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, 'roadmapLectures')
      ),
    ]);

  const profiles: UserProfile[] = usersSnap.docs.map((d) => d.data() as UserProfile);

  const scores: TestScore[] = scoresSnap.docs.map((d) => {
    const raw = d.data() as Record<string, unknown>;
    return {
      id: d.id,
      uid: String(raw.uid ?? ''),
      testId: String(raw.testId ?? ''),
      folderId: String(raw.folderId ?? ''),
      score: Number(raw.score ?? 0),
      maxScore: Number(raw.maxScore ?? 0),
      percentage: Number(raw.percentage ?? 0),
      visibility: 'cohort',
      submittedAtIso: toIso(raw.submittedAt),
      submittedAt: raw.submittedAt,
    };
  });

  const progressList: UserProgress[] = progressSnap.docs.map((d) => {
    const raw = d.data() as Record<string, unknown>;
    return {
      uid: String(raw.uid ?? d.id),
      completedLectureIds: Array.isArray(raw.completedLectureIds)
        ? (raw.completedLectureIds as string[])
        : [],
      visibility: 'cohort',
      updatedAt: raw.updatedAt,
    };
  });

  const subjects: RoadmapSubject[] = subjectsSnap.docs
    .map((d) => d.data() as RoadmapSubject)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  const chapters: RoadmapChapter[] = chaptersSnap.docs
    .map((d) => d.data() as RoadmapChapter)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  const lectures: RoadmapLecture[] = lecturesSnap.docs
    .map((d) => d.data() as RoadmapLecture)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  return { profiles, scores, progressList, subjects, chapters, lectures };
}

export async function fetchMyAttempt(testId: string, uid: string): Promise<TestAttempt | null> {
  const attemptId = `${testId}_${uid}`;
  const path = `attempts/${attemptId}`;
  try {
    const snap = await getDoc(doc(db, 'attempts', attemptId));
    if (!snap.exists()) return null;
    const raw = snap.data() as Record<string, unknown>;
    return {
      id: snap.id,
      uid: String(raw.uid ?? uid),
      testId: String(raw.testId ?? testId),
      folderId: String(raw.folderId ?? ''),
      learnerName: String(raw.learnerName ?? 'Student'),
      score: Number(raw.score ?? 0),
      maxScore: Number(raw.maxScore ?? 0),
      percentage: Number(raw.percentage ?? 0),
      rawAnswers: (raw.rawAnswers ?? {}) as RawAnswersMap,
      results: Array.isArray(raw.results) ? (raw.results as TestAttempt['results']) : [],
      submittedAtIso: toIso(raw.submittedAt),
      submittedAt: raw.submittedAt,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function submitOfficialAttempt(input: {
  uid: string;
  testId: string;
  folderId: string;
  learnerName: string;
  rawAnswers: RawAnswersMap;
  grading: GradingSummary;
}): Promise<{ score: TestScore; attempt: TestAttempt }> {
  const docId = `${input.testId}_${input.uid}`;
  const safeName = input.learnerName.trim().slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) || 'Student';
  const batch = writeBatch(db);

  // Strip undefined properties from nested result objects so Firestore never rejects them.
  const cleanResults = JSON.parse(JSON.stringify(input.grading.results));
  const cleanAnswers = JSON.parse(JSON.stringify(input.rawAnswers));

  batch.set(doc(db, 'scores', docId), {
    uid: input.uid,
    testId: input.testId,
    folderId: input.folderId,
    score: input.grading.totalScore,
    maxScore: input.grading.maxScore,
    percentage: input.grading.percentage,
    visibility: 'cohort',
    submittedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'attempts', docId), {
    uid: input.uid,
    testId: input.testId,
    folderId: input.folderId,
    learnerName: safeName,
    score: input.grading.totalScore,
    maxScore: input.grading.maxScore,
    percentage: input.grading.percentage,
    rawAnswers: cleanAnswers,
    results: cleanResults,
    submittedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `scores/${docId}`);
  }

  const nowIso = new Date().toISOString();
  return {
    score: {
      id: docId,
      uid: input.uid,
      testId: input.testId,
      folderId: input.folderId,
      score: input.grading.totalScore,
      maxScore: input.grading.maxScore,
      percentage: input.grading.percentage,
      visibility: 'cohort',
      submittedAtIso: nowIso,
    },
    attempt: {
      id: docId,
      uid: input.uid,
      testId: input.testId,
      folderId: input.folderId,
      learnerName: safeName,
      score: input.grading.totalScore,
      maxScore: input.grading.maxScore,
      percentage: input.grading.percentage,
      rawAnswers: cleanAnswers,
      results: cleanResults,
      submittedAtIso: nowIso,
    },
  };
}

export async function saveUserProgress(
  uid: string,
  completedLectureIds: string[]
): Promise<UserProgress> {
  const uniqueBounded = Array.from(new Set(completedLectureIds)).slice(
    0,
    BLUEPRINT_LIMITS.COMPLETED_LECTURES_MAX
  );
  const ref = doc(db, 'progress', uid);
  const path = `progress/${uid}`;

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        completedLectureIds: uniqueBounded,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid,
        completedLectureIds: uniqueBounded,
        visibility: 'cohort',
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }

  return {
    uid,
    completedLectureIds: uniqueBounded,
    visibility: 'cohort',
  };
}

// ---- Admin Roadmap CRUD ----

export async function createRoadmapSubject(
  adminUid: string,
  title: string,
  description: string,
  order: number
): Promise<RoadmapSubject> {
  const titleCheck = validateBoundedText(title, BLUEPRINT_LIMITS.SUBJECT_TITLE_MAX, true, 'Subject title');
  if (!titleCheck.valid) throw new Error(titleCheck.error);
  const descCheck = validateBoundedText(description, BLUEPRINT_LIMITS.SUBJECT_DESC_MAX, false, 'Description');
  if (!descCheck.valid) throw new Error(descCheck.error);

  const id = createDocId('sub', titleCheck.trimmed);
  const payload = {
    id,
    title: titleCheck.trimmed,
    description: descCheck.trimmed,
    order,
    visibility: 'cohort' as const,
    createdBy: adminUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'roadmapSubjects', id), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `roadmapSubjects/${id}`);
  }
  return { ...payload };
}

export async function updateRoadmapSubject(
  subjectId: string,
  title: string,
  description: string,
  order: number
): Promise<void> {
  const titleCheck = validateBoundedText(title, BLUEPRINT_LIMITS.SUBJECT_TITLE_MAX, true, 'Subject title');
  if (!titleCheck.valid) throw new Error(titleCheck.error);
  const descCheck = validateBoundedText(description, BLUEPRINT_LIMITS.SUBJECT_DESC_MAX, false, 'Description');
  if (!descCheck.valid) throw new Error(descCheck.error);

  try {
    await updateDoc(doc(db, 'roadmapSubjects', subjectId), {
      title: titleCheck.trimmed,
      description: descCheck.trimmed,
      order,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `roadmapSubjects/${subjectId}`);
  }
}

export async function deleteRoadmapSubjectCascade(
  subjectId: string,
  chapterIds: string[],
  lectureIds: string[]
): Promise<void> {
  const batch = writeBatch(db);
  for (const lid of lectureIds) {
    batch.delete(doc(db, 'roadmapLectures', lid));
  }
  for (const cid of chapterIds) {
    batch.delete(doc(db, 'roadmapChapters', cid));
  }
  batch.delete(doc(db, 'roadmapSubjects', subjectId));
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `roadmapSubjects/${subjectId}`);
  }
}

export async function createRoadmapChapter(
  adminUid: string,
  subjectId: string,
  title: string,
  order: number
): Promise<RoadmapChapter> {
  const check = validateBoundedText(title, BLUEPRINT_LIMITS.CHAPTER_TITLE_MAX, true, 'Chapter title');
  if (!check.valid) throw new Error(check.error);

  const id = createDocId('ch', check.trimmed);
  const payload = {
    id,
    subjectId,
    title: check.trimmed,
    order,
    visibility: 'cohort' as const,
    createdBy: adminUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'roadmapChapters', id), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `roadmapChapters/${id}`);
  }
  return { ...payload };
}

export async function updateRoadmapChapter(
  chapterId: string,
  title: string,
  order: number
): Promise<void> {
  const check = validateBoundedText(title, BLUEPRINT_LIMITS.CHAPTER_TITLE_MAX, true, 'Chapter title');
  if (!check.valid) throw new Error(check.error);
  try {
    await updateDoc(doc(db, 'roadmapChapters', chapterId), {
      title: check.trimmed,
      order,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `roadmapChapters/${chapterId}`);
  }
}

export async function deleteRoadmapChapterCascade(
  chapterId: string,
  lectureIds: string[]
): Promise<void> {
  const batch = writeBatch(db);
  for (const lid of lectureIds) {
    batch.delete(doc(db, 'roadmapLectures', lid));
  }
  batch.delete(doc(db, 'roadmapChapters', chapterId));
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `roadmapChapters/${chapterId}`);
  }
}

export async function createRoadmapLecture(
  adminUid: string,
  subjectId: string,
  chapterId: string,
  title: string,
  order: number
): Promise<RoadmapLecture> {
  const check = validateBoundedText(title, BLUEPRINT_LIMITS.LECTURE_TITLE_MAX, true, 'Lecture title');
  if (!check.valid) throw new Error(check.error);

  const id = createDocId('lec', check.trimmed);
  const payload = {
    id,
    subjectId,
    chapterId,
    title: check.trimmed,
    order,
    visibility: 'cohort' as const,
    createdBy: adminUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'roadmapLectures', id), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `roadmapLectures/${id}`);
  }
  return { ...payload };
}

export async function updateRoadmapLecture(
  lectureId: string,
  title: string,
  order: number
): Promise<void> {
  const check = validateBoundedText(title, BLUEPRINT_LIMITS.LECTURE_TITLE_MAX, true, 'Lecture title');
  if (!check.valid) throw new Error(check.error);
  try {
    await updateDoc(doc(db, 'roadmapLectures', lectureId), {
      title: check.trimmed,
      order,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `roadmapLectures/${lectureId}`);
  }
}

export async function deleteRoadmapLecture(lectureId: string): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'roadmapLectures', lectureId));
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `roadmapLectures/${lectureId}`);
  }
}
