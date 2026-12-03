const express = require('express')
const { setup } = require('../dist/setup')

const app = express()
setup(app)

module.exports = app