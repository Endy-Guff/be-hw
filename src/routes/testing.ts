import * as express from "express";

const testingRouter: express.Router = express.Router()

testingRouter.delete('/all-data', (_, res) => {
  res.send(204)
})

export default testingRouter