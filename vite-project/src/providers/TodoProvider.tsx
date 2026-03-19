
import { createContext } from "react";
import { useState } from "react";
import type { TodoContextType, Todo } from "@/types/type"

export const todoContext = createContext<TodoContextType>({} as TodoContextType);


export const TodoProvider = ({ children }: any)=>{
  const [todos, setTodos] = useState<Todo[]>([])

  return (
    <todoContext.Provider value={{todos, setTodos}}>
      {children}
    </todoContext.Provider>

  )
}