import { Question } from '../types/quiz';

export const QUIZ_STORAGE_KEY = 'c-quiz-v1';
export const QUIZ_REVISION = 2;
export const TOTAL_QUESTIONS = 19;
export const MAX_SCORE = 33;

export const QUESTIONS: Question[] = [
  {
    id: 'Q1',
    number: 1,
    kind: 'diagram_single_fill',
    marks: 1,
    prompt: 'Which CPU unit performs addition and bitwise AND? Enter its three-letter abbreviation.',
    instruction: 'Type one word inside the CPU diagram.',
    inputType: 'word',
    answer: 'ALU',
    explanation: 'The arithmetic logic unit performs arithmetic and logical operations.',
  },
  {
    id: 'Q2',
    number: 2,
    kind: 'diagram_pipeline',
    marks: 5,
    prompt: 'Fill in all five blanks (i to v) in the compilation pipeline diagram.',
    instruction: 'Complete every blank directly inside the diagram below. Each blank is worth 1 mark.',
    steps: [
      {
        id: 'i',
        label: 'i',
        input: 'Preprocessor',
        output: 'Compiler',
        promptContext: 'Blank (i): Output of Preprocessor (input to Compiler)',
        answer: 'Modified Source Program',
        marks: 1,
        explanation: 'The preprocessor expands macros and includes headers to produce the modified source program.',
      },
      {
        id: 'ii',
        label: 'ii',
        input: 'Assembler',
        output: 'Linker & Loader',
        promptContext: 'Blank (ii): Stage between Assembler and Linker & Loader',
        answer: 'Relocatable Machine Code',
        marks: 1,
        explanation: 'Relocatable machine code can be relocated and combined by the linker and loader.',
      },
      {
        id: 'iii',
        label: 'iii',
        input: 'Linker & Loader',
        output: '',
        promptContext: 'Blank (iii): Final output after Linker & Loader',
        answer: 'Target Machine Code',
        marks: 1,
        explanation: 'The linker and loader produce the final target machine code ready to execute.',
      },
      {
        id: 'iv',
        label: 'iv',
        input: 'Relocatable code callout',
        output: '',
        promptContext: 'Blank (iv): "It can be executed on any part of main ___"',
        answer: 'Memory',
        marks: 1,
        explanation: 'Relocatable code can be loaded and executed in any part of main memory.',
      },
      {
        id: 'v',
        label: 'v',
        input: 'Assembler callout',
        output: '',
        promptContext: 'Blank (v): "Output of assembler is ___"',
        answer: 'Executable Code',
        marks: 1,
        explanation: 'In this diagram, the callout identifies the assembler output as executable code.',
      },
    ],
  },
  {
    id: 'Q3',
    number: 3,
    kind: 'short_answer',
    shortAnswerId: 'Q3',
    marks: 2,
    prompt: 'Why is C considered a middle-level language? Give an example of low-level work in C. Write one or two sentences.',
    instruction: 'Write your answer in the text area below.',
    concepts: [
      {
        id: 'pointer',
        label: 'Pointer concept',
        aliases: ['pointer', 'pointers'],
      },
      {
        id: 'pointer_arithmetic',
        label: 'Address calculation / pointer arithmetic',
        aliases: [
          'arithmetic',
          'address calculation',
          'address calculations',
          'pointer math',
          'pointer maths',
        ],
      },
    ],
    modelAnswer: 'C combines high-level features like functions and loops with low-level access to memory. Pointer arithmetic lets a program move between elements of an array.',
  },
  {
    id: 'Q4',
    number: 4,
    kind: 'binary_matrix',
    marks: 6,
    prompt: "Choose ONE 8-bit two's complement representation for each number.",
    instruction: 'Pick one 8-bit binary string for each decimal value. Leading zeros are preserved.',
    rows: [
      {
        id: 'row-1',
        valueLabel: '7',
        options: [
          { key: 'A', label: '00000111' },
          { key: 'B', label: '00001110' },
          { key: 'C', label: '11111000' },
          { key: 'D', label: '10000111' },
        ],
        answerKey: 'A',
        marks: 1,
      },
      {
        id: 'row-2',
        valueLabel: '14',
        options: [
          { key: 'A', label: '00000111' },
          { key: 'B', label: '00011100' },
          { key: 'C', label: '00001110' },
          { key: 'D', label: '11110010' },
        ],
        answerKey: 'C',
        marks: 1,
      },
      {
        id: 'row-3',
        valueLabel: '-8',
        options: [
          { key: 'A', label: '00001000' },
          { key: 'B', label: '11110111' },
          { key: 'C', label: '10001000' },
          { key: 'D', label: '11111000' },
        ],
        answerKey: 'D',
        marks: 1,
      },
      {
        id: 'row-4',
        valueLabel: '4',
        options: [
          { key: 'A', label: '00000010' },
          { key: 'B', label: '00000100' },
          { key: 'C', label: '00001000' },
          { key: 'D', label: '11111100' },
        ],
        answerKey: 'B',
        marks: 1,
      },
      {
        id: 'row-5',
        valueLabel: '9',
        options: [
          { key: 'A', label: '00001001' },
          { key: 'B', label: '00010010' },
          { key: 'C', label: '11111001' },
          { key: 'D', label: '11110110' },
        ],
        answerKey: 'A',
        marks: 1,
      },
      {
        id: 'row-6',
        valueLabel: '-12',
        options: [
          { key: 'A', label: '00001100' },
          { key: 'B', label: '11110011' },
          { key: 'C', label: '11110100' },
          { key: 'D', label: '10001100' },
        ],
        answerKey: 'C',
        marks: 1,
      },
    ],
    explanation: 'For positive values, pad the binary value with zeros. For negative values, invert the eight bits of the magnitude and add 1. For example, -8 is 11111000 and -12 is 11110100.',
  },
  {
    id: 'Q5',
    number: 5,
    kind: 'code_diagram_fills',
    marks: 2,
    prompt: 'Fill in both blanks (i and ii) in the annotated C program diagram.',
    instruction: 'Complete each callout pointing from the highlighted lines of code. Each blank is worth 1 mark.',
    codeLines: [
      '#include <stdio.h>',
      'int main() {',
      '    int a = 10, b = 20;',
      '    int c;',
      '    c = a + b;',
      '    printf("%d", c);',
      '    return 0;',
      '}',
    ],
    annotations: [
      {
        id: 'i',
        label: 'i',
        lineIndex: 1,
        lineLabel: 'int main() {',
        prefix: 'argv and',
        suffix: '',
        inputType: 'word',
        answer: 'argc',
        marks: 1,
        explanation: 'main accepts command-line argument count (argc) and argument vector (argv).',
      },
      {
        id: 'ii',
        label: 'ii',
        lineIndex: 6,
        lineLabel: 'return 0;',
        prefix: 'return',
        suffix: 'if not compiles',
        inputType: 'integer',
        answer: '1',
        marks: 1,
        explanation: 'Returning 0 indicates success, whereas returning 1 signals a failure or error status.',
      },
    ],
  },
  {
    id: 'Q6',
    number: 6,
    kind: 'short_answer',
    shortAnswerId: 'Q6',
    marks: 4,
    prompt: 'Name the four categories of C instructions used in this course. Write the four names in any order.',
    instruction: 'Separate the four names with newlines, spaces, or commas.',
    concepts: [
      {
        id: 'declaration',
        label: 'Declaration',
        aliases: [
          'declaration',
          'declarations',
          'declarative',
          'type declaration',
          'variable declaration',
        ],
      },
      {
        id: 'arithmetic',
        label: 'Arithmetic',
        aliases: [
          'arithmetic',
          'arithmetical',
          'arithmetic operation',
          'arithmetic operations',
        ],
      },
      {
        id: 'io',
        label: 'Input/output',
        aliases: ['input', 'output', 'input output', 'i/o', 'io'],
      },
      {
        id: 'control',
        label: 'Control',
        aliases: [
          'control',
          'control flow',
          'flow control',
          'control statement',
          'control statements',
        ],
      },
    ],
    modelAnswer: 'Declaration, arithmetic, input/output and control. These describe declaring variables, performing calculations, exchanging data and directing execution. Use this course grouping for grading. It is not a formal list of all statement forms in the C standard.',
  },
  {
    id: 'Q7',
    number: 7,
    kind: 'single_choice',
    marks: 1,
    prompt: 'On this system, sizeof(int) is 4 and each byte contains 8 bits. How many bits does one int occupy? Choose ONE answer.',
    instruction: 'Select one option.',
    options: [
      { key: 'A', label: '4' },
      { key: 'B', label: '8' },
      { key: 'C', label: '16' },
      { key: 'D', label: '32' },
    ],
    answerKey: 'D',
    explanation: 'Multiply 4 bytes by 8 bits per byte to get 32 bits. The size of int depends on the system.',
    specialWrongNote: {
      choiceKey: 'A',
      message: 'The byte trap got you! Four is the size in bytes. The question asked for bits.',
    },
  },
  {
    id: 'Q8',
    number: 8,
    kind: 'multi_select',
    marks: 1,
    prompt: 'Assume ASCII. Pick ALL the correct options.',
    instruction: 'Select every option that is correct.',
    code: `char ch = 'b';
ch = ch + 3;`,
    options: [
      { key: 'A', label: '%c prints e' },
      { key: 'B', label: '%d prints 101' },
      { key: 'C', label: '%c prints d' },
      { key: 'D', label: "ch equals 'a' + 4" },
    ],
    answerKeys: ['A', 'B', 'D'],
    explanation: 'The ASCII code of b is 98. Adding 3 gives 101, the code of e. Adding 4 to the code of a also gives 101.',
  },
  {
    id: 'Q9',
    number: 9,
    kind: 'single_choice',
    marks: 1,
    prompt: 'What is 7 % 3? Choose ONE answer.',
    instruction: 'Select one option.',
    options: [
      { key: 'A', label: '0' },
      { key: 'B', label: '1' },
      { key: 'C', label: '2' },
      { key: 'D', label: '3' },
    ],
    answerKey: 'B',
    explanation: 'The % operator gives the remainder. Seven divided by three leaves 1.',
  },
  {
    id: 'Q10',
    number: 10,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Read the code and choose ONE output.',
    instruction: 'Select one option.',
    code: `int a = -5;
int b = (a > 0) ? 10 : 20;
printf("%d", b);`,
    options: [
      { key: 'A', label: '-5' },
      { key: 'B', label: '10' },
      { key: 'C', label: '20' },
      { key: 'D', label: '0' },
    ],
    answerKey: 'C',
    explanation: 'The condition a > 0 is false, so the conditional operator selects 20.',
  },
  {
    id: 'Q11',
    number: 11,
    kind: 'multi_select',
    marks: 1,
    prompt: 'Pick ALL the true statements.',
    instruction: 'Select every statement that is true.',
    options: [
      { key: 'A', label: 'while is an entry-controlled loop' },
      { key: 'B', label: 'do-while runs its body at least once' },
      { key: 'C', label: 'continue ends the loop completely' },
      { key: 'D', label: 'break works in switch and in loops' },
    ],
    answerKeys: ['A', 'B', 'D'],
    explanation: 'A while loop tests first. A do-while loop tests after the body. continue skips the rest of the current iteration. break exits the nearest enclosing loop or switch.',
  },
  {
    id: 'Q12',
    number: 12,
    kind: 'fill_in',
    marks: 1,
    prompt: 'What does the program print? Enter one number.',
    instruction: 'Type one integer.',
    code: `int step = 2;
int tick(void) {
    static int score = 1;
    int bonus = 3;
    score += step + bonus;
    step++; bonus++;
    return score;
}
int main(void) {
    tick(); tick();
    printf("%d", tick());
}`,
    inputType: 'integer',
    answer: '19',
    explanation: 'The static score survives each call. The local bonus starts at 3 each time. The three calls add 5, 6 and 7 to the initial 1, giving 6, 12 and finally 19.',
  },
  {
    id: 'Q13',
    number: 13,
    kind: 'multi_select',
    marks: 1,
    prompt: 'Pick ALL the true statements.',
    instruction: 'Select every statement that is true.',
    options: [
      { key: 'A', label: 'Functions help us reuse code' },
      { key: 'B', label: 'A void function returns no value' },
      { key: 'C', label: 'Call by value copies values to formal parameters' },
      { key: 'D', label: 'A function can be called only once' },
    ],
    answerKeys: ['A', 'B', 'C'],
    explanation: 'A function may be called repeatedly. D is false.',
  },
  {
    id: 'Q14',
    number: 14,
    kind: 'single_choice',
    marks: 1,
    prompt: 'What is fib(6)? Choose ONE answer.',
    instruction: 'Select one option.',
    code: `int fib(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fib(n-1) + fib(n-2);
}`,
    options: [
      { key: 'A', label: '5' },
      { key: 'B', label: '6' },
      { key: 'C', label: '8' },
      { key: 'D', label: '13' },
    ],
    answerKey: 'C',
    explanation: 'Starting at index 0, the values are 0, 1, 1, 2, 3, 5, 8. Index 6 gives 8.',
  },
  {
    id: 'Q15',
    number: 15,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Choose ONE output.',
    instruction: 'Select one option.',
    code: `int a = 10;
void f1() { int a = 20; a = a + 5; }
void f2() { a = a + 5; }
int main() { f1(); f2(); printf("%d", a); }`,
    options: [
      { key: 'A', label: '10' },
      { key: 'B', label: '15' },
      { key: 'C', label: '20' },
      { key: 'D', label: '30' },
    ],
    answerKey: 'B',
    explanation: 'Only f2 changes the global a from 10 to 15. The a in f1 is local.',
  },
  {
    id: 'Q16',
    number: 16,
    kind: 'fill_in',
    marks: 1,
    prompt: 'How many characters does puts display before its newline? Enter one number.',
    instruction: 'Type one integer.',
    code: `char label[] = {'C', 'A', 'T', '\\0', 'S', '\\0'};
puts(label);`,
    inputType: 'integer',
    answer: '3',
    explanation: 'puts stops at the first null character, so only C, A and T appear before the newline.',
  },
  {
    id: 'Q17',
    number: 17,
    kind: 'fill_in',
    marks: 1,
    prompt: 'Which member name completes the code so that it prints 42? Enter one word.',
    instruction: 'Type one word.',
    code: `struct Ticket { int seat; int price; };
struct Ticket t = {42, 90};
printf("%d", t.___);`,
    inputType: 'word',
    answer: 'seat',
    explanation: 'The first initializer sets t.seat to 42. The dot operator selects that member.',
  },
  {
    id: 'Q18',
    number: 18,
    kind: 'fill_in',
    marks: 1,
    prompt: 'Trace both calls. What does the program print? Enter one number.',
    instruction: 'Type one integer.',
    code: `void move(int **cursor, int delta) {
    **cursor += delta;
    (*cursor)++;
    delta = 0;
}
int main(void) {
    int bins[] = {4, 7, 2};
    int *p = bins;
    int n = 3;
    move(&p, n);
    move(&p, bins[0]);
    printf("%d", bins[1] + *p + n);
}`,
    inputType: 'integer',
    answer: '19',
    explanation: "The first call changes bins[0] to 7 and advances p. The second adds 7 to bins[1], making 14, then moves p to the final 2. The caller's n stays 3. The result is 14 + 2 + 3.",
  },
  {
    id: 'Q19',
    number: 19,
    kind: 'single_choice',
    marks: 1,
    prompt: 'In int a[10]; the base address is 1000 and each int takes 4 bytes. What is the address of a[7]? Choose ONE answer.',
    instruction: 'Select one option.',
    options: [
      { key: 'A', label: '1007' },
      { key: 'B', label: '1024' },
      { key: 'C', label: '1028' },
      { key: 'D', label: '1032' },
    ],
    answerKey: 'C',
    explanation: 'The first item is at index 0. Seven positions at 4 bytes each give 1000 + 7 × 4 = 1028.',
  },
];
