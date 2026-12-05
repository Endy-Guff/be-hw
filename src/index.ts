import 'dotenv/config'
import express from 'express'
import {setup} from "./setup";
import testingRouter from "./routes/testing";
import videoRouter from "./routes/video";

const app = express();
setup(app)

app.listen(3000, () => {
  console.log('app has been started')
});