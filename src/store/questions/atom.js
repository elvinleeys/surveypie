import { atom } from 'jotai';

const questionState = atom([
  {
    title: '질문 1입니다.',
    desc: '설명 1입니다.',
    type: 'text',
    required: false,
    options: {
      placeholder: 'placeholder 입니다.',
    },
  },
  {
    title: '질문 2입니다.',
    desc: '설명 2입니다.',
    type: 'textarea',
    required: false,
    options: {
      placeholder: 'placeholder 입니다.',
    },
  },
  {
    title: '질문 3입니다.',
    desc: '설명 3입니다.',
    type: 'select',
    required: false,
    options: {
      items: ['답변1', '답변2', '답변3', '답변4', '답변5'],
    },
  },
]);

export default questionState;
