import path from "node:path";

const config = {
  plugins: {
    // XSS mitigation: Escape </style> sequences before Tailwind processing
    // This prevents breaking out of HTML <style> tags when CSS is embedded
    [path.resolve(process.cwd(), "postcss-escape-style-close.mjs")]: {},
    "@tailwindcss/postcss": {},
  },
};

export default config;
