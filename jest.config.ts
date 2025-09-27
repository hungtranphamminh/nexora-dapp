import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

const appModuleNameMapper = {
  "^@/(.*)$": "<rootDir>/src/$1",
  "^@/images/(.*)$": "<rootDir>/public/images/$1",
  "^@/providers/(.*)$": "<rootDir>/src/providers/$1",
  "^@/components/(.*)$": "<rootDir>/src/components/$1",
  "^@/utils/(.*)$": "<rootDir>/src/utils/$1",
  "^@/types/(.*)$": "<rootDir>/src/types/$1",
  "^@/store/(.*)$": "<rootDir>/src/store/$1",
  "^@/gifs/(.*)$": "<rootDir>/public/gifs/$1"
};

// Add any custom config to be passed to Jest
const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: appModuleNameMapper

}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
export default createJestConfig(config)