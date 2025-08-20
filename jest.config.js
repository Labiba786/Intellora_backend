module.exports = {
    testEnvironment: 'node',
    setupFiles: ['dotenv/config'],
    setupFilesAfterEnv: ['./tests/setup.js'],
    verbose: true,
    testTimeout: 10000,
    collectCoverageFrom: [
        'src/**/*.js',
        '!src/server.js'
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/'
    ]
};