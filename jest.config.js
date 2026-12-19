module.exports = {
    transform: {
        '^.+\\.ts?$': [
            'ts-jest',
            {
                tsconfig: {
                    importHelpers: true,
                    types: ['jest'],
                },
            },
        ],
    },
    testEnvironment: 'node',
    testRegex: '/test/.*\\.(test|spec)?\\.(ts)$',
    moduleFileExtensions: ['ts', 'js'],
};
