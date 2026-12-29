module.exports = {
  default: {
    paths: ['features/api/**/*.feature'],
    require: ['dist-cucumber/features/api/support/steps.js'],
    format: ['progress', 'json:reports/cucumber/api-report.json'],
    publishQuiet: true,
  },
};
