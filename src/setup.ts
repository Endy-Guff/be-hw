import * as express from "express";
import testingRouter from "./routes/testing";
import videoRouter from "./routes/video";

export const setup = (app: express.Express) => {
  app.use(express.json());

  app.get("/", function (request, response) {
    response.send("<h2>Привет Express!</h2>");
  });

  app.use('/testing', testingRouter)
  app.use('/videos', videoRouter)

  return app
}