module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: [
    'src/js/luhn.js',
    'src/js/payment-system.js',
  ],
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100,
    },
  },
  coverageReporters: ['text', 'html', 'lcov'],
};
