'use strict'

const https = require('https')
const net = require('net')

https.globalAgent.createConnection = () =>
  net.connect(Number(process.env.OFFLINE_PORT), '127.0.0.1')
