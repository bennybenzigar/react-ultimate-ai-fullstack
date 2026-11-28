
import { useEffect, useState } from "react"

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = window.localStorage.getItem(key)

      if (storedValue !== null) {
        return JSON.parse(storedValue) as T
      }

      return initialValue
    } catch (error) {
      console.error("Unable to read localStorage:", error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(
        key,
        JSON.stringify(value)
      )
    } catch (error) {
      console.error("Unable to save localStorage:", error)
    }
  }, [key, value])

  return [value, setValue] as const
}

export default useLocalStorage
