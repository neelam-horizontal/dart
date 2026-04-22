import nextJest from 'next/jest';

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  moduleNameMapper: {
    // Handle module aliases (this will be automatically configured for you soon)
    '^components/(.*)$': '<rootDir>/src/components/$1',
    '^hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^helpers/(.*)$': '<rootDir>/src/helpers/$1',
    '^src/(.*)$': '<rootDir>/src/$1',
    '^/src/pages/(.*)$': '<rootDir>/src/pages/$1',
    '^lib/(.*)$': '<rootDir>/src/lib/$1',
    '\\.svg$': '<rootDir>/__mocks__/svg.js',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig);

process.env = Object.assign(process.env, {
  XMCLOUD_CM_URL: 'https://xmc-horizontald25ed-playadoconn17cd-dev.sitecorecloud.io',
  JSS_APP_NAME: 'basic_site',
});
