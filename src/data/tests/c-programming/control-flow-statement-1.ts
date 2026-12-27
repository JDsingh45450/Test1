import { Question } from '../../../types/quiz';
import { TestDefinition } from '../types';

const CONTROL_FLOW_1_QUESTIONS: Question[] = [
  {
    id: 'Q1',
    number: 1,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following C-Prog. The output of the program is _____.',
    instruction: 'Select one option.',
    code: `#include <stdio.h>
int main(void)
{
    int i = 2, j = 3, k = 4;
    if (i < j ? 1 : 0)
        printf("GATE");
    else
        printf("Wallah2023");
    return 0;
}`,
    options: [
      { key: 'A', label: 'GATE' },
      { key: 'B', label: '2023WALLAH' },
      { key: 'C', label: 'TEWALLAH' },
      { key: 'D', label: 'EWALLAH' },
    ],
    answerKey: 'A',
    explanation: '',
  },
  {
    id: 'Q2',
    number: 2,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following C-Prog. The output is _____.',
    instruction: 'Select one option.',
    code: `#include <stdio.h>
void main( )
{
    int a, b, c, d;
    a = 2; b = -1; c = 3; d = -4;
    if(a = b - c - d)
        printf("%d%d%d", a++, b--, c++);
    else
        printf("%d%d%d", c--, ++a, ++b);
}`,
    options: [
      { key: 'A', label: '1 -2 4' },
      { key: 'B', label: '3 1 0' },
      { key: 'C', label: '2 1 -3' },
      { key: 'D', label: '3 3 0' },
    ],
    answerKey: 'B',
    explanation: '',
  },
  {
    id: 'Q3',
    number: 3,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following C-Prog. The output of the program is _____.',
    instruction: 'Select one option.',
    code: `#include <stdio.h>
int main(void)
{
    int a = 3 > 2 ? 0 ? 0 : 1 : 5;
    if(a = a - 1)
        printf("GATE 2023");
    else
        printf("GATE WALLAH");
    return 0;
}`,
    options: [
      { key: 'A', label: 'GATE 2023' },
      { key: 'B', label: 'GATE WALLAH' },
      { key: 'C', label: 'Compiler error' },
      { key: 'D', label: 'Garbage value' },
    ],
    answerKey: 'B',
    explanation: '',
  },
  {
    id: 'Q4',
    number: 4,
    kind: 'fill_in',
    marks: 1,
    prompt: 'The value of a at the end of the program is __.',
    instruction: 'Enter one integer.',
    code: `#include <stdio.h>
void main()
{
    int a;
    a = printf("GATE Wallah 2023");
    if(a%4 == 0)
        a = a + 5;
    else
        a = a - 5;
    printf("%d", a++);
}`,
    inputType: 'integer',
    answer: '22',
    explanation: '',
  },
  {
    id: 'Q5',
    number: 5,
    kind: 'fill_in',
    marks: 1,
    prompt: 'The output is __.',
    instruction: 'Enter one integer.',
    code: `#include <stdio.h>
void main( )
{
    int i, j, k;
    j = 4;
    k = 0;
    i = j < k ? k : j--;
    if (j < i)
        j = j + k - 1;
    if (j == i)
        j = j - i;
    else
        j = j + --k;
    printf("%d", j + k - i);
}`,
    inputType: 'integer',
    answer: '-4',
    explanation: '',
  },
  {
    id: 'Q6',
    number: 6,
    kind: 'fill_in',
    marks: 1,
    prompt: 'Consider the following program: The output is ________.',
    instruction: 'Enter one integer.',
    code: `#include<stdio.h>
int main()
{
    int a=19, b=20;
    if(a++<b--) printf("%d",a+++--b);
    else printf("%d", ++a+--b);
    return 0;
}`,
    inputType: 'integer',
    answer: '38',
    explanation: '',
  },
  {
    id: 'Q7',
    number: 7,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following C-Prog. The output string is:',
    instruction: 'Select one option.',
    code: `#include<stdio.h>
void main()
{
    int a=0;
    printf("%d", a);
    if(a=2){
        printf("Hi");
        printf("%d",a);
    }else{
        printf("Bye");
    }
    printf("%d", a);
}`,
    options: [
      { key: 'A', label: '0Hi22' },
      { key: 'B', label: '0Hi20' },
      { key: 'C', label: '0Bye0' },
      { key: 'D', label: '0Hi00' },
    ],
    answerKey: 'A',
    explanation: '',
  },
  {
    id: 'Q8',
    number: 8,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following C-Prog. The output is__',
    instruction: 'Select one option.',
    code: `#include<stdio.h>
void main()
{
    int a=0, b=0;
    a=(a=4)||(b=1);
    if(a&&b)
        printf("CProgramming");
    else
        printf("GATE");
    printf("%d",b);
}`,
    options: [
      { key: 'A', label: 'CProgramming0' },
      { key: 'B', label: 'CProgramming1' },
      { key: 'C', label: 'GATE0' },
      { key: 'D', label: 'GATE1' },
    ],
    answerKey: 'C',
    explanation: '',
  },
];

export const CONTROL_FLOW_STATEMENT_1: TestDefinition = {
  id: 'control-flow-statement-1',
  folderId: 'c-programming',
  kind: 'dpp',
  title: 'Control Flow Statement: 1',
  description: '8 C Programming questions on if-else, ternary operators, short-circuit logic, and increment/decrement flow.',
  maxScore: 8,
  questions: CONTROL_FLOW_1_QUESTIONS,
  accent: 'yellow',
  theme: 'newspaper',
  hideExplanations: true,
  solutionVideoUrl: 'https://drive.google.com/file/d/1uV1duuica04ovSiRf-n991fsrQ4LcRkk/view?usp=drivesdk',
  solutionVideoLabel: 'Watch Solution Video',
};
