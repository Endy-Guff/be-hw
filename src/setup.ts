import * as express from "express";
import testingRouter from "./routes/testing";
import videoRouter from "./routes/video";
import {ApiError} from "./errors/api-error";
import blogRouter from "./routes/blogs";
import postRouter from "./routes/posts";

export const setup = (app: express.Express) => {
  app.use(express.json());

  app.get("/hometask_01/api/", function (request, response) {
    response.send("<h2>Привет Express!</h2>");
  });

  app.use('/hometask_01/api/testing', testingRouter)
  app.use('/hometask_01/api/videos', videoRouter)

  app.use('/ht_02/api/testing', testingRouter)
  app.use('/ht_02/api/blogs', blogRouter)
  app.use('/ht_02/api/posts', postRouter)

  // error-handler — всегда последним, после всех роутов и middleware
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (err instanceof ApiError) {
      return err.send(res)
    }

    return res.status(500).json({errorsMessages: [{message: 'Internal server error', field: 'server'}]})
  })

  return app
}