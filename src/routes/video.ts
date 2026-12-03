import * as express from "express";
import {db} from "../db/db.js";
import type {ICreateVideoDto} from "../dto/create-video.dto.js";
import type {IUpdateVideoDto} from "../dto/update-video.dto.js";
import {validateCreateVideoDto} from "../validators/create-video.validator.js";
import {validateUpdateVideoDto} from "../validators/update-video.validator.js";
import {createVideo} from "../factories/video.factory.js";
import {ApiError} from "../errors/api-error.js";

const videoRouter: express.Router = express.Router()

videoRouter.get('/', (_, res) => {
  res.send(db)
})

videoRouter.get('/:id', (req, res) => {
  const id = Number(req.params.id)

  if (Number.isNaN(id)) {
    return ApiError.badRequest([{message: 'id must be a number', field: 'id'}]).send(res)
  }

  const video = db.find(v => v.id === id)

  if (!video) {
    return ApiError.notFound('id', 'Video not found').send(res)
  }

  res.send(video)
})

videoRouter.put('/:id', (req: express.Request<{ id: string }, {}, IUpdateVideoDto>, res) => {
  const id = Number(req.params.id)

  if (Number.isNaN(id)) {
    return ApiError.badRequest([{message: 'id must be a number', field: 'id'}]).send(res)
  }

  const video = db.find(v => v.id === id)

  if (!video) {
    return ApiError.notFound('id', 'Video not found').send(res)
  }

  const errors = validateUpdateVideoDto(req.body)

  if (errors.length > 0) {
    return ApiError.badRequest(errors).send(res)
  }

  Object.assign(video, req.body)

  res.sendStatus(204)
})

videoRouter.delete('/:id', (req, res) => {
  const id = Number(req.params.id)

  if (Number.isNaN(id)) {
    return ApiError.badRequest([{message: 'id must be a number', field: 'id'}]).send(res)
  }

  const index = db.findIndex(v => v.id === id)

  if (index === -1) {
    return ApiError.notFound('id', 'Video not found').send(res)
  }

  db.splice(index, 1)

  res.sendStatus(204)
})

videoRouter.post('/', (req: express.Request<{}, {}, ICreateVideoDto>, res) => {
  const errors = validateCreateVideoDto(req.body)

  if (errors.length > 0) {
    return ApiError.badRequest(errors).send(res)
  }

  const newVideo = createVideo(req.body)
  db.push(newVideo)

  res.status(201).send(newVideo)
})

export default videoRouter