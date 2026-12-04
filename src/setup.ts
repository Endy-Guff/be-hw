import * as express from "express";
import testingRouter from "./routes/testing";
import videoRouter from "./routes/video";

export const setup = (app: express.Express) => {
  app.use(express.json());

  app.get("/hometask_01/api/", function (request, response) {
    response.send("<h2>Привет Express!</h2>");
  });

  app.use('/hometask_01/api/testing', testingRouter)
  app.use('/hometask_01/api/videos', videoRouter)

  return app
}