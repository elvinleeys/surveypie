import { atom, useAtomValue } from 'jotai';
import React from 'react';
import styled from 'styled-components';

import testState from '../../store/test/atom';

const PageB = () => {
  const testWithComma = atom((get) => {
    const abcdArr = get(testState);
    return abcdArr.join(',');
  });

  const test = useAtomValue(testWithComma);

  return <CompletionPageWrapper>{test}</CompletionPageWrapper>;
};

const CompletionPageWrapper = styled.div`
  background-color: aqua;
  padding: 4em;
`;

export default PageB;
