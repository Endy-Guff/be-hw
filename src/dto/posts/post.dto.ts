export interface IPostDto {
  id: string
  title: string
  shortDescription: string
  content: string
  blogId: string
  blogName: string
}

export type ICreatePostDto = Omit<IPostDto, 'id' | 'blogName'>