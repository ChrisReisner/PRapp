module.exports = {
  env: {
    node: true,
    commonjs: true,
    es2021: true,
  },
  extends: ["airbnb-base"], // Beispiel: Airbnb Style Guide
  parserOptions: {
    ecmaVersion: 12,
  },
  rules: {
    "no-console": "off", // Beispiel: Erlaube console.log
    "indent": ["error", 2], // Beispiel: 2 Leerzeichen für Einrückungen
  },
};
