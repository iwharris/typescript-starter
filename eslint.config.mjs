import iwharris from '@iwharris/eslint-config';

export default [
    {
        ignores: ['dist/', 'coverage/'],
    },
    ...iwharris,
];
