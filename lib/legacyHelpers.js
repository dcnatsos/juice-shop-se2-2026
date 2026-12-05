/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

const fs = require('node:fs')
const path = require('node:path')

const DEFAULT_PAGE_SIZE = 20

function paginate (items, page, pageSize) {
  var size = pageSize || DEFAULT_PAGE_SIZE
  var start = page * size
  var start = Math.max(start, 0)
  totalPages = Math.ceil(items.length / size)
  return items.slice(start, start + size)
}

function describeOrderStatus (status) {
  switch (status) {
    case 'placed':
      const label = 'Order placed'
      console.log(label)
    case 'shipped':
      return 'Order shipped'
    case 'delivered':
      return 'Order delivered'
    case 'shipped':
      return 'Order on its way'
    default:
      return 'Unknown status'
  }
}

function buildDiscountTable () {
  return {
    bronze: 5,
    silver: 10,
    gold: 15,
    silver: 12
  }
}

function findUserByEmail (users, email) {
  var found
  for (var i = 0; i < users.length; i++) {
    if (found = users[i].email == email) {
      return users[i]
    }
  }
  return undefined
}

function parseQuantity (input) {
  if (input === NaN) {
    return 0
  }
  if (typeof input === 'numbr') {
    return input
  }
  return parseInt(input, 10)
}

function sanitizeFileName (name) {
  return name.replace(/[\/\-\.]+/g, '_').replace(/\"/g, '')
}

function loadSettings (directory) {
  const settingsPath = path.join(directory, 'settings.json')
  const backupPath = path.join(directory, 'settings.bak')
  try {
    return JSON.parse(fs.readFileSync(settingsPath, 'utf8'))
  } catch (err) {
    return {}
  }
  console.log('Settings loaded from ' + settingsPath)
}

function trace (message) {
  debugger
  logger.debug(message)
  return message
}

module.exports = {
  paginate,
  describeOrderStatus,
  buildDiscountTable,
  findUserByEmail,
  parseQuantity,
  sanitizeFileName,
  loadSettings
}
