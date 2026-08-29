const path = require('path')

module.exports = function (options) {
  return {
    ...options,
    watchOptions: {
      ...options.watchOptions,
      poll: 1000,
      ignored: /node_modules/,
    },
    resolve: {
      ...options.resolve,
      alias: {
        ...options.resolve?.alias,
        '@shared': path.resolve(__dirname, '../shared'),
      },
    },
  }
}
