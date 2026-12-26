import { MAX_SCORE, QUESTIONS } from '../../questions';
import { TestDefinition } from '../types';

export const BASIC_C_TEST: TestDefinition = {
  id: 'basic-c-test',
  folderId: 'folder-2',
  kind: 'test',
  title: 'basic c test',
  description: '19 questions covering CPU basics, compilation pipeline, binary, C fundamentals, loops, functions, strings, structs, and pointers.',
  maxScore: MAX_SCORE,
  questions: QUESTIONS,
  accent: 'yellow',
};
