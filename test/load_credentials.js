var fs = require('fs')
var path = require('path')

// The live tests control a real air conditioner, so having credentials.js is
// not enough to run them: SENSIBO_LIVE_TESTS=1 must be set as well.
var live = process.env.SENSIBO_LIVE_TESTS === '1' &&
  fs.existsSync(path.join(__dirname, 'credentials.js'))

module.exports = {
  live: live,
  credentials: live ? require('./credentials') : require('./credentials_sample')
}
