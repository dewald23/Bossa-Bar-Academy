/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type QuizState = 'start' | 'quiz' | 'results';
