module.exports = {
  env: {
    node: true,
    es2021: true,
    jest: true
  },
  extends: ['eslint:recommended', 'plugin:node/recommended'],
  plugins: ['node'],
  parserOptions: {
    ecmaVersion: 2021
  },
  settings: {
    node: {
      version: '>=18.0.0'
    }
  },
  rules: {
    'no-console': 'warn',
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'node/no-unpublished-require': 'off'
  },
  overrides: [
    {
      files: ['src/tests/**/*.js'],
      rules: {
        'node/no-missing-require': 'off',
        'node/no-unsupported-features/es-syntax': 'off'
      }
    }
  ]
};
