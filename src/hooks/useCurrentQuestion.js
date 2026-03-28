import { useAtomValue } from 'jotai';

import questionState from '../store/questions/atom';
import useStep from './useStep';

function useCurrentQuestion() {
  const step = useStep();
  const questions = useAtomValue(questionState);

  return questions[step];
}

export default useCurrentQuestion;
