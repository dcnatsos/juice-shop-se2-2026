/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import config from 'config'
import { type Request, type Response } from 'express'

import * as utils from '../lib/utils'

type VersionResponse = {
  version: string
}

export function retrieveAppVersion () {
  return (_req: Request, res: Response) => {
    const body: VersionResponse = {
      version: config.get('application.showVersionNumber') ? utils.version() : ''
    }
    res.json(body)
  }
}
