module.exports = {
  default: {
    requireModule: [
      "ts-node/register"
    ],
    require: [
      "src/config/**/*.ts",
      "src/pages/**/*.ts",
      "src/steps/**/*.ts",
      "src/utils/**/*.ts"
    ],
    paths: ["features/**/*.feature"],
    format: [
      "progress",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html"
    ],
    publishQuiet: true
  }
};
