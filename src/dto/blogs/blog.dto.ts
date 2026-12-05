export interface IBlogDto {
  id: string
  name: string
  description: string
  websiteUrl: string
}

export type ICreateBlogDto = Omit<IBlogDto, 'id'>