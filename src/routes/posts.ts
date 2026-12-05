import * as express from "express";
import type { Request } from "express";
import { body } from "express-validator";
import {blogsDb, postsDb} from "../db/db.js";
import {ApiError} from "../errors/api-error.js";
import type { ICreatePostDto } from "../dto/posts/post.dto.js";
import {basicAuthMiddleware} from "../middleware/basic-auth.middleware.js";
import {validateRequest} from "../middleware/validate-request.middleware.js";

const postRouter: express.Router = express.Router()

const postBodyValidation = [
  body('title')
    .isString()
    .withMessage('title must be a string')
    .bail()
    .trim()
    .isLength({ min: 1, max: 30 })
    .withMessage('title must be 1-30 characters'),
  body('shortDescription')
    .isString()
    .withMessage('shortDescription must be a string')
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('shortDescription must be 1-100 characters'),
  body('content')
    .isString()
    .withMessage('content must be a string')
    .bail()
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('content must be 1-1000 characters'),
  body('blogId')
    .isString()
    .withMessage('blogId must be a string')
    .bail()
    .trim()
    .isLength({ min: 1 })
    .withMessage('blogId is required'),
]

postRouter.get('/', (_, res) => {
  res.status(200).send(postsDb)
})

postRouter.get('/:id', (req, res, next) => {
  const post = postsDb.find((p) => p.id === req.params.id)

  if (!post) {
    return next(ApiError.notFound('id', 'Post not found'))
  }

  res.status(200).send(post)
})

postRouter.post('/',
  basicAuthMiddleware,
  ...postBodyValidation,
  validateRequest,
  (req: Request<{}, {}, ICreatePostDto>, res, next) => {
    const blog = blogsDb.find((b) => b.id === req.body.blogId)

    if (!blog) {
      return next(ApiError.notFound('blogId', 'Blog not found'))
    }

    const newPost = {
      id: crypto.randomUUID(),
      title: req.body.title,
      shortDescription: req.body.shortDescription,
      content: req.body.content,
      blogId: req.body.blogId,
      blogName: blog.name,
    }

    postsDb.push(newPost)
    res.status(201).send(newPost)
  }
)

postRouter.put('/:id',
  basicAuthMiddleware,
  ...postBodyValidation,
  validateRequest,
  (req: Request<{ id: string }, {}, ICreatePostDto>, res, next) => {
    const post = postsDb.find((p) => p.id === req.params.id)

    if (!post) {
      return next(ApiError.notFound('id', 'Post not found'))
    }

    const blog = blogsDb.find((b) => b.id === req.body.blogId)

    if (!blog) {
      return next(ApiError.notFound('blogId', 'Blog not found'))
    }

    post.title = req.body.title
    post.shortDescription = req.body.shortDescription
    post.content = req.body.content
    post.blogId = req.body.blogId
    post.blogName = blog.name

    res.sendStatus(204)
  }
)

postRouter.delete('/:id',
  basicAuthMiddleware,
  (req, res, next) => {
    const index = postsDb.findIndex((p) => p.id === req.params.id)

    if (index === -1) {
      return next(ApiError.notFound('id', 'Post not found'))
    }

    postsDb.splice(index, 1)
    res.sendStatus(204)
  }
)

export default postRouter