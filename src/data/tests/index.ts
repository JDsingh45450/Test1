import { BASIC_C_TEST } from './folder-2/basic-c-test';
import { TestDefinition, TestFolder } from './types';

export type { FolderAccent, TestDefinition, TestFolder, TestKind } from './types';

/**
 * Add new folders here as you send test PDFs/PPTs in chat
 * (for example: 'c-programming' -> name: 'c programming').
 */
export const TEST_FOLDERS: TestFolder[] = [
  {
    id: 'folder-2',
    name: 'folder 2',
    description: 'Baseline C test & early GATE 2028 drills.',
    accent: 'yellow',
  },
];

/**
 * Register every Test and DPP file here.
 * To add a new test from a PDF: create 1 file under src/data/tests/<folder>/<slug>.ts
 * and append it to this array.
 */
export const TESTS: TestDefinition[] = [
  BASIC_C_TEST,
];

export function getFolderById(folderId: string): TestFolder | undefined {
  return TEST_FOLDERS.find((folder) => folder.id === folderId);
}

export function getTestById(testId: string): TestDefinition | undefined {
  return TESTS.find((test) => test.id === testId);
}

export function getTestsByFolder(folderId: string): TestDefinition[] {
  return TESTS.filter((test) => test.folderId === folderId);
}
