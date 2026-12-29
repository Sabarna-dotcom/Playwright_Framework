module.exports = {
  default: {
    paths: ['features/api/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['features/api/support/**/*.ts'],
    format: ['progress', 'json:reports/cucumber/api-report.json'],
    publishQuiet: true,
  },
};
