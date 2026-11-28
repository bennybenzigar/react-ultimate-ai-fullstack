
// import {
//   createContext,
//   useContext,
//   useState,
// } from "react"

// import type { ReactNode } from "react"

// interface User {
//   id: number
//   name: string
//   email: string
//   role: string
// }

// interface UserContextType {
//   user: User
//   updateUser: (updatedUser: User) => void
// }

// const initialUser: User = {
//   id: 1,
//   name: "Workspace Admin",
//   email: "admin@workflowx.ai",
//   role: "ADMIN",
// }

// const UserContext = createContext<UserContextType | undefined>(
//   undefined
// )

// interface UserProviderProps {
//   children: ReactNode
// }

// export function UserProvider({ children }: UserProviderProps) {
//   const [user, setUser] = useState<User>(initialUser)

//   function updateUser(updatedUser: User) {
//     setUser(updatedUser)
//   }

//   return (
//     <UserContext.Provider value={{ user, updateUser }}>
//       {children}
//     </UserContext.Provider>
//   )
// }

// export function useUser() {
//   const context = useContext(UserContext)

//   if (!context) {
//     throw new Error(
//       "useUser must be used inside UserProvider"
//     )
//   }

//   return context
// }
