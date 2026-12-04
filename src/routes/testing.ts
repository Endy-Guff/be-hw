import * as express from "express";
import {db} from "../db/db.js";

const testingRouter: express.Router = express.Router()

testingRouter.delete('/all-data', (_, res) => {
  db.length = 0
  res.sendStatus(204)
})

export default testingRouter