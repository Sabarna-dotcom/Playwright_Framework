module.exports = {
  default: {
    paths: ['features/database/**/*.feature'],
    require: ['dist-cucumber/features/database/support/steps.js'],
    format: ['progress', 'json:reports/cucumber/database-demo-report.json'],
    publishQuiet: true,
  },
};
