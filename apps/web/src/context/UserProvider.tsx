import { useState } from "react"

import type { ReactNode } from "react"

import { UserContext } from "./user-context"

import type { User } from "./user.types"

interface UserProviderProps {
  children: ReactNode
}

const initialUser: User = {
  id: 1,
  name: "Workspace Admin",
  email: "admin@workflowx.ai",
  role: "ADMIN",
}

export function UserProvider({
  children,
}: UserProviderProps) {

  const [user, setUser] = useState<User>(initialUser)

  function updateUser(updatedUser: User) {
    setUser(updatedUser)
  }

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}