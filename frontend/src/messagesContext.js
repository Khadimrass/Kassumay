import { createContext, useContext } from 'react'

export const MessagesContext = createContext(null)

// const { succes, confirmer } = useMessages()
export function useMessages() {
  return useContext(MessagesContext)
}
