// Index file for all Switch-Case Practice Problems

import { switchCaseProblem1 } from './problem1';
import { switchCaseProblem2 } from './problem2';
import { switchCaseProblem3 } from './problem3';
import { switchCaseProblem4 } from './problem4';
import { switchCaseProblem5 } from './problem5';
import { switchCaseProblem6 } from './problem6';
import { switchCaseProblem7 } from './problem7';
import { switchCaseProblem8 } from './problem8';
import { switchCaseProblem9 } from './problem9';
import { switchCaseProblem10 } from './problem10';

export const allSwitchCaseProblems = [
  switchCaseProblem1,
  switchCaseProblem2,
  switchCaseProblem3,
  switchCaseProblem4,
  switchCaseProblem5,
  switchCaseProblem6,
  switchCaseProblem7,
  switchCaseProblem8,
  switchCaseProblem9,
  switchCaseProblem10,
];

export const SwitchCasePracticeData = {
  category: 'Switch-Case Statements',
  description: 'Master switch-case decision-making with 10 intermediate problems',
  totalProblems: 10,
  problems: allSwitchCaseProblems,
  topics: [
    'Menu-Driven Applications',
    'Multiple Case Handling',
    'Fall-Through Logic',
    'Nested Switch Statements',
    'Character and Number Mapping',
    'Integer-Based Decision Making',
    'Real-world Applications'
  ]
};
