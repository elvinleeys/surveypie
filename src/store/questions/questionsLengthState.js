import { atom } from 'jotai';

import questionState from './atom';

const questionsLengthState = atom((get) => {
  const questions = get(questionState);
  return questions.length;
});

export default questionsLengthState;
