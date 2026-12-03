import * as express from "express";

const testingRouter: express.Router = express.Router()

testingRouter.delete('/all-data', (_, res) => {
  res.sendStatus(204)
})

export default testingRouter