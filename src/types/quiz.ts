export type QuestionKind =
  | 'diagram_single_fill'
  | 'diagram_pipeline'
  | 'code_diagram_fills'
  | 'short_answer'
  | 'binary_matrix'
  | 'single_choice'
  | 'multi_select'
  | 'fill_in';

export type FillInputType = 'word' | 'integer' | 'phrase';

export interface ChoiceOption {
  key: string;
  label: string;
}

export interface PipelineStepDef {
  id: string;
  label: string;
  input: string;
  output: string;
  promptContext: string;
  answer: string;
  marks: number;
  explanation: string;
}

export interface CodeAnnotationDef {
  id: string;
  label: string;
  lineIndex: number;
  lineLabel: string;
  prefix: string;
  suffix: string;
  inputType: FillInputType;
  answer: string;
  marks: number;
  explanation: string;
}

export interface BinaryRowDef {
  id: string;
  valueLabel: string;
  options: ChoiceOption[];
  answerKey: string;
  marks: number;
}

export interface ConceptRule {
  id: string;
  label: string;
  aliases: string[];
}

export interface BaseQuestion {
  id: string;
  number: number;
  marks: number;
  prompt: string;
  instruction: string;
  code?: string;
  command?: string;
}

export interface DiagramSingleFillQuestion extends BaseQuestion {
  kind: 'diagram_single_fill';
  inputType: FillInputType;
  answer: string;
  explanation: string;
}

export interface DiagramPipelineQuestion extends BaseQuestion {
  kind: 'diagram_pipeline';
  steps: PipelineStepDef[];
}

export interface CodeDiagramFillsQuestion extends BaseQuestion {
  kind: 'code_diagram_fills';
  codeLines: string[];
  annotations: CodeAnnotationDef[];
}

export interface ShortAnswerQuestion extends BaseQuestion {
  kind: 'short_answer';
  shortAnswerId: 'Q3' | 'Q6';
  modelAnswer: string;
  concepts: ConceptRule[];
}

export interface BinaryMatrixQuestion extends BaseQuestion {
  kind: 'binary_matrix';
  rows: BinaryRowDef[];
  explanation: string;
}

export interface SingleChoiceQuestion extends BaseQuestion {
  kind: 'single_choice';
  options: ChoiceOption[];
  answerKey: string;
  explanation: string;
  specialWrongNote?: {
    choiceKey: string;
    message: string;
  };
}

export interface MultiSelectQuestion extends BaseQuestion {
  kind: 'multi_select';
  options: ChoiceOption[];
  answerKeys: string[];
  explanation: string;
}

export interface FillInQuestion extends BaseQuestion {
  kind: 'fill_in';
  inputType: FillInputType;
  answer: string;
  explanation: string;
}

export type Question =
  | DiagramSingleFillQuestion
  | DiagramPipelineQuestion
  | CodeDiagramFillsQuestion
  | ShortAnswerQuestion
  | BinaryMatrixQuestion
  | SingleChoiceQuestion
  | MultiSelectQuestion
  | FillInQuestion;

export type RawAnswerValue =
  | string
  | string[]
  | Record<string, string>;

export type RawAnswersMap = Record<string, RawAnswerValue>;

export type GradeStatus = 'Correct' | 'Partial' | 'Incorrect' | 'Unanswered';

export interface GradedSubpart {
  id: string;
  label: string;
  promptContext: string;
  options?: ChoiceOption[];
  submittedDisplay: string;
  correctDisplay: string;
  earned: number;
  max: number;
  status: GradeStatus;
  explanation: string;
}

export interface GradedQuestionResult {
  questionId: string;
  number: number;
  kind: QuestionKind;
  prompt: string;
  instruction: string;
  code?: string;
  command?: string;
  options?: ChoiceOption[];
  submittedDisplay: string;
  correctDisplay: string;
  earned: number;
  max: number;
  status: GradeStatus;
  explanation: string;
  matchedConcepts?: string[];
  missingConcepts?: string[];
  subparts?: GradedSubpart[];
}

export interface GradingSummary {
  totalScore: number;
  maxScore: number;
  percentage: number;
  results: GradedQuestionResult[];
}

export type AttemptStatus = 'in_progress' | 'submitted';

export interface SavedAttempt {
  version: 1;
  quizRevision?: number;
  name: string;
  startTime: string;
  currentQuestionIndex: number;
  currentSubpartIndex: number;
  view: 'quiz' | 'review' | 'results';
  rawAnswers: RawAnswersMap;
  status: AttemptStatus;
  submittedAt?: string;
  grading?: GradingSummary;
}
