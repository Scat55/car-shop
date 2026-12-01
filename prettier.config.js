/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
export default {
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/app/styles/index.css',
  singleQuote: true,
  trailingComma: 'all',
  semi: true,
  printWidth: 120,
};
