import { GradedQuestionResult, RawAnswersMap } from './quiz';

export const ADMIN_EMAIL = 'jd63850gjk@gmail.com';

export const BLUEPRINT_LIMITS = {
  DISPLAY_NAME_MIN: 1,
  DISPLAY_NAME_MAX: 40,
  AVATAR_DATA_MAX: 32000,
  PHOTO_URL_MAX: 1000,
  SUBJECT_TITLE_MAX: 80,
  SUBJECT_DESC_MAX: 200,
  CHAPTER_TITLE_MAX: 100,
  LECTURE_TITLE_MAX: 120,
  COMPLETED_LECTURES_MAX: 500,
  ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
} as const;

export type AvatarPresetId = 'panda' | 'fox' | 'cat' | 'frog' | 'shiba';
export type AvatarType = 'preset' | 'custom' | 'google';

export const AVATAR_PRESETS: Array<{ id: AvatarPresetId; label: string; bg: string }> = [
  { id: 'panda', label: 'Panda', bg: '#93E8BC' },
  { id: 'fox', label: 'Fox', bg: '#FFDE38' },
  { id: 'cat', label: 'Cat', bg: '#C3ACFF' },
  { id: 'frog', label: 'Frog', bg: '#93E8BC' },
  { id: 'shiba', label: 'Shiba', bg: '#FF85B5' },
];

export interface UserProfile {
  uid: string;
  displayName: string;
  avatarType: AvatarType;
  presetId: AvatarPresetId;
  avatarData?: string;
  photoUrl?: string;
  visibility: 'cohort';
  updatedAt?: unknown;
}

export interface TestScore {
  id: string;
  uid: string;
  testId: string;
  folderId: string;
  score: number;
  maxScore: number;
  percentage: number;
  visibility: 'cohort';
  submittedAtIso: string;
  submittedAt?: unknown;
}

export interface TestAttempt {
  id: string;
  uid: string;
  testId: string;
  folderId: string;
  learnerName: string;
  score: number;
  maxScore: number;
  percentage: number;
  rawAnswers: RawAnswersMap;
  results: GradedQuestionResult[];
  submittedAtIso: string;
  submittedAt?: unknown;
}

export interface RoadmapSubject {
  id: string;
  title: string;
  description: string;
  order: number;
  visibility: 'cohort';
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RoadmapChapter {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  visibility: 'cohort';
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RoadmapLecture {
  id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  order: number;
  visibility: 'cohort';
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProgress {
  uid: string;
  completedLectureIds: string[];
  visibility: 'cohort';
  updatedAt?: unknown;
}
