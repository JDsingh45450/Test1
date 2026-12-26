import { Question } from '../../../types/quiz';
import { TestDefinition } from '../types';

const DPP_1_QUESTIONS: Question[] = [
  {
    id: 'Q1',
    number: 1,
    kind: 'single_choice',
    marks: 1,
    prompt: 'The value of a is ___',
    instruction: 'Choose one option.',
    code: `#include <stdio.h>
int main(void)
{
    int a;
    a = 2 * 6/5 + 3.0/2 + 1;
    printf("%d", a);
    return 0;
}`,
    options: [
      { key: 'A', label: '4.9' },
      { key: 'B', label: '4.0' },
      { key: 'C', label: '4.5' },
      { key: 'D', label: '4' },
    ],
    answerKey: 'D',
    explanation: '',
  },
  {
    id: 'Q2',
    number: 2,
    kind: 'single_choice',
    marks: 1,
    prompt: 'The value of a printed is ___',
    instruction: 'Choose one option.',
    code: `#include <stdio.h>
int main(void)
{
    int a;
    a = 16.0 /4 * 5 % 3;
    printf("%d", a);
    return 0;
}`,
    options: [
      { key: 'A', label: 'Compiler error' },
      { key: 'B', label: '8.0' },
      { key: 'C', label: '2' },
      { key: 'D', label: '8' },
    ],
    answerKey: 'A',
    explanation: '',
  },
  {
    id: 'Q3',
    number: 3,
    kind: 'fill_in',
    marks: 1,
    prompt: 'Consider the following program. The output is',
    instruction: 'Enter one number.',
    code: `#include<stdio.h>
void main()
{
    int a;
    a=32>24>13>10>8>-1>0;
    printf("%d",a);
}`,
    inputType: 'integer',
    answer: '1',
    explanation: '',
  },
  {
    id: 'Q4',
    number: 4,
    kind: 'fill_in',
    marks: 1,
    prompt: 'The output is ____.',
    instruction: 'Enter one number.',
    code: `#include<stdio.h>
void main()
{
    int a;
    a=25>15>0!=12<45>42!= 65;
    printf("%d",a);
}`,
    inputType: 'integer',
    answer: '1',
    explanation: '',
  },
  {
    id: 'Q5',
    number: 5,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following program. The output is?',
    instruction: 'Choose one option.',
    code: `#include<stdio.h>
void main()
{
    int a=0, b=1;
    a=(a=5)&&(b=0);
    printf("%d", a);
    printf("%d", b);
}`,
    options: [
      { key: 'A', label: '50' },
      { key: 'B', label: '00' },
      { key: 'C', label: '10' },
      { key: 'D', label: 'Compiler error' },
    ],
    answerKey: 'B',
    explanation: '',
  },
  {
    id: 'Q6',
    number: 6,
    kind: 'single_choice',
    marks: 1,
    prompt: `Consider the following statements:
P: The precedence of the modulus operator is higher than multiplication or division operator.
Q: The result of the modulus operator contains the sign of the second operand.
Which of the following statements is/are INCORRECT?`,
    instruction: 'Choose one option.',
    options: [
      { key: 'A', label: 'Only P' },
      { key: 'B', label: 'Only Q' },
      { key: 'C', label: 'Both P and Q' },
      { key: 'D', label: 'Neither P nor Q' },
    ],
    answerKey: 'C',
    explanation: '',
  },
  {
    id: 'Q7',
    number: 7,
    kind: 'single_choice',
    marks: 1,
    prompt: 'Consider the following program. The output is-',
    instruction: 'Choose one option.',
    code: `#include<stdio.h>
void main()
{
    int a=2022;
    printf("%d%d%d", a!=2024, a=2023, a==2021);
}`,
    options: [
      { key: 'A', label: '020220' },
      { key: 'B', label: '020231' },
      { key: 'C', label: '002021' },
      { key: 'D', label: '120230' },
    ],
    answerKey: 'D',
    explanation: '',
  },
  {
    id: 'Q8',
    number: 8,
    kind: 'fill_in',
    marks: 1,
    prompt: 'Consider the following program. The output is ________.',
    instruction: 'Enter one number.',
    code: `#include<stdio.h>
void main()
{
    int x=-2023;
    printf("%d", ~(x=x+5)) ;
}`,
    inputType: 'integer',
    answer: '2017',
    explanation: '',
  },
];

export const DPP_1_DATA_TYPES_AND_OPERATOR: TestDefinition = {
  id: 'dpp-1-data-types-and-operator',
  folderId: 'c-programming',
  kind: 'dpp',
  title: 'DPP 1 ( Data types and Operator)',
  description: '8 C Programming questions on data types, precedence, relational, logical, assignment, and bitwise operators.',
  maxScore: 8,
  questions: DPP_1_QUESTIONS,
  accent: 'pink',
  theme: 'y2k',
  hideExplanations: true,
  solutionVideoUrl: 'https://drive.google.com/file/d/1Kjqu47KCKEAGLF3GdJNQJtizzqTfojGm/view?usp=drivesdk',
  solutionVideoLabel: 'Watch DPP Solution Video',
};
