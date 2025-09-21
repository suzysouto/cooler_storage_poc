export interface BlogTypes {
  id: number
  title: string
  content: string
}

export interface BlogProps {
  posts: BlogTypes[]
}