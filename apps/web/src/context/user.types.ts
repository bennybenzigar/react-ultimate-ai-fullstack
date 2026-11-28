export interface User {
  id: number
  name: string
  email: string
  role: string
}

export interface UserContextType {
  user: User
  updateUser: (updatedUser: User) => void
}