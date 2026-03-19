import { TodoForm } from "../organisms/TodoForm"
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { todoContext } from "@/providers/TodoProvider";
import React from "react"

export const EditTodo = React.memo(()=>{
  const { id } = useParams();
  const { todos } = useContext(todoContext);
  const targetTodo = todos.find((todo) => todo.id === id);
  return (
    <div className="">
      <h1>Todo編集ページ</h1>
      <TodoForm {...targetTodo} />
    </div>
  )
})