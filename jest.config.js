module.exports = {
    moduleFileExtensions: ['js', 'json', 'ts'],
    rootDir: 'src',
    testRegex: '.*\\.spec\\.ts$',
    transform: {
        '^.+\\.(t|j)s$': [
            'ts-jest',
            {
                tsconfig: 'tsconfig.test.json',
            },
        ],
    },
    collectCoverageFrom: ['**/*.(t|j)s'],
    coverageDirectory: '../coverage',
    testEnvironment: 'node',
    moduleNameMapper: {
        '^@tmdb/(.*)$': '<rootDir>/tmdb/$1',
        '^@search/(.*)$': '<rootDir>/search/$1',
        '^@auth/(.*)$': '<rootDir>/auth/$1',
        '^@users/(.*)$': '<rootDir>/users/$1',
    },
};