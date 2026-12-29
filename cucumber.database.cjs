module.exports = {
  default: {
    paths: ['features/database/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['features/database/support/**/*.ts'],
    format: ['progress', 'json:reports/cucumber/database-demo-report.json'],
    publishQuiet: true,
  },
};
