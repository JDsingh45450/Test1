import { Question } from '../../types/quiz';

export type TestKind = 'test' | 'dpp';

export type FolderAccent = 'yellow' | 'lilac' | 'pink' | 'mint';

export type TestTheme = 'brutal' | 'y2k' | 'newspaper';

export interface TestFolder {
  id: string;
  name: string;
  description: string;
  accent: FolderAccent;
}

export interface TestDefinition {
  id: string;
  folderId: string;
  kind: TestKind;
  title: string;
  description: string;
  maxScore: number;
  questions: Question[];
  accent: FolderAccent;
  theme?: TestTheme;
  hideExplanations?: boolean;
  solutionVideoUrl?: string;
  solutionVideoLabel?: string;
}
