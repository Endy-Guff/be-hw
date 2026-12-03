import express from 'express'
import { setup } from '../src/setup'

const app = express()
setup(app)

export default app