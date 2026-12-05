import * as express from "express";
import {blogsDb, db, postsDb} from "../db/db.js";

const testingRouter: express.Router = express.Router()

testingRouter.delete('/all-data', (_, res) => {
  db.length = 0
  blogsDb.length = 0
  postsDb.length = 0

  res.sendStatus(204)
})

export default testingRouter