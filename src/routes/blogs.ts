import * as express from "express";
import type { Request } from "express";
import { body } from "express-validator";
import {blogsDb} from "../db/db.js";
import {ApiError} from "../errors/api-error.js";
import type { ICreateBlogDto } from "../dto/blogs/blog.dto.js";
import {basicAuthMiddleware} from "../middleware/basic-auth.middleware.js";
import {validateRequest} from "../middleware/validate-request.middleware.js";

const blogRouter: express.Router = express.Router()

const blogBodyValidation = [
  body('name')
    .isString()
    .withMessage('name must be a string')
    .bail()
    .trim()
    .isLength({ min: 1, max: 15 })
    .withMessage('name must be 1-15 characters'),
  body('description')
    .isString()
    .withMessage('description must be a string')
    .bail()
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('description must be 1-500 characters'),
  body('websiteUrl')
    .isString()
    .withMessage('websiteUrl must be a string')
    .bail()
    .trim()
    .matches(/^https:\/\/([a-zA-Z0-9_-]+\.)+[a-zA-Z0-9_-]+(\/[^\s]*)?$/)
    .withMessage('websiteUrl must be a valid https URL')
    .bail()
    .isLength({ min: 1, max: 100 })
    .withMessage('websiteUrl must be 1-100 characters'),
]

blogRouter.get('/', (_, res) => {
  res.status(200).send(blogsDb)
})

blogRouter.get('/:id', (req, res, next) => {
  const blog = blogsDb.find((b) => b.id === req.params.id)

  if (!blog) {
    return next(ApiError.notFound('id', 'Blog not found'))
  }

  res.status(200).send(blog)
})

blogRouter.post('/',
  basicAuthMiddleware,
  ...blogBodyValidation,
  validateRequest,
  (req: Request<{}, {}, ICreateBlogDto>, res) => {
    const newBlog = {
      id: crypto.randomUUID(),
      ...req.body,
    }

    blogsDb.push(newBlog)
    res.status(201).send(newBlog)
  }
)

blogRouter.put('/:id',
  basicAuthMiddleware,
  ...blogBodyValidation,
  validateRequest,
  (req: Request<{ id: string }, {}, ICreateBlogDto>, res, next) => {
    const blog = blogsDb.find((b) => b.id === req.params.id)

    if (!blog) {
      return next(ApiError.notFound('id', 'Blog not found'))
    }

    blog.name = req.body.name
    blog.description = req.body.description
    blog.websiteUrl = req.body.websiteUrl

    res.sendStatus(204)
  }
)

blogRouter.delete('/:id',
  basicAuthMiddleware,
  (req, res, next) => {
    const index = blogsDb.findIndex((b) => b.id === req.params.id)

    if (index === -1) {
      return next(ApiError.notFound('id', 'Blog not found'))
    }

    blogsDb.splice(index, 1)
    res.sendStatus(204)
  }
)

export default blogRouter