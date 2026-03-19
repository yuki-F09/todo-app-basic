import type { ColumnDef } from "@tanstack/react-table"
import type { Todo } from "../../../types/type"
import { TodoActions, CheckAction, OpenAccordion } from "./Actions"
import { todoContext } from "@/providers/TodoProvider";
import { useContext } from "react"
import React from "react"

export const columns: ColumnDef<Todo>[] = [
  {
    accessorKey: "checkbox",
    header: "",
    cell: ({row}) =>{
      const  { setTodos } = useContext(todoContext);
      const status = row.original.status
      return (
        <>
          <input type="checkbox" checked={status} onChange={()=>CheckAction({ todo: row.original }, setTodos)}/>
        </>
      )}
  
  },
  {
    accessorKey: "title",
    header: "タイトル",
    cell: ({row}) =>{
      return (
        <div className="text-left">
          <OpenAccordion todo={row.original}/>
        </div>
      )
    }
  },
  {
    accessorKey: "status",
    header: "状態",
    cell: ({row}) =>{
      return (
        <div className="text-left">
          {row.original.status === true ?
          <p><span className="bg-yellow-200">完了</span></p> :
          <p>未完了</p>
          }
          </div>
      )
    }
  },
  {
    accessorKey:"actions",
    header:"アクション",
    cell: React.memo(({row})=>{
      return(
        <TodoActions todo={row.original}/>
      )
    })
  }

]