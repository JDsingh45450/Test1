import { BASIC_C_TEST } from './folder-2/basic-c-test';
import { DPP_1_DATA_TYPES_AND_OPERATOR } from './c-programming/dpp-1-data-types-and-operator';
import { CONTROL_FLOW_STATEMENT_1 } from './c-programming/control-flow-statement-1';
import { TestDefinition, TestFolder } from './types';

export type { FolderAccent, TestDefinition, TestFolder, TestKind, TestTheme } from './types';

/**
 * Add new folders here as you send test PDFs/PPTs in chat.
 */
export const TEST_FOLDERS: TestFolder[] = [
  {
    id: 'folder-2',
    name: 'folder 2',
    description: 'Baseline C test & early GATE 2028 drills.',
    accent: 'yellow',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    description: 'Topic-wise DPPs and C Programming tests.',
    accent: 'pink',
  },
];

/**
 * Register every Test and DPP file here.
 * To add a new test from a PDF: create 1 file under src/data/tests/<folder>/<slug>.ts
 * and append it to this array.
 */
export const TESTS: TestDefinition[] = [
  BASIC_C_TEST,
  DPP_1_DATA_TYPES_AND_OPERATOR,
  CONTROL_FLOW_STATEMENT_1,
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
