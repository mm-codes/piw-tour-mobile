const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', '.agents/**', '.claude/**', 'expo/**'],
  },
  {
    files: ['*.config.js'],
    languageOptions: {
      globals: {
        __dirname: 'readonly',
        module: 'readonly',
        require: 'readonly',
      },
    },
  },
  {
    rules: {
      'react/display-name': 'off',
    },
  },
  {
    // react-hooks/immutability doesn't yet recognize Reanimated's
    // SharedValue.value mutation, which is the library's intended API.
    files: ['components/ui/AnimatedPressable.tsx'],
    rules: {
      'react-hooks/immutability': 'off',
    },
  },
]);
