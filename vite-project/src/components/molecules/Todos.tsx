import type { Todo } from "../../types/type"

import { columns } from "../atoms/table-components/Colmns"
import { DataTable } from "../atoms/table-components/Table"
import { getDocs, collection } from 'firebase/firestore';
import { db } from '@/firebase';
import { useEffect } from "react";
import { todoContext } from "@/providers/TodoProvider";
import { useContext } from "react"
import React from 'react';


export const Todos = React.memo(()=>{
  const {todos, setTodos} = useContext(todoContext)
  useEffect(()=>{
    const fetchTodos = async ()=>{
      const querySnapshot = await getDocs(collection(db, "todos"));
      const fetchedTodos = querySnapshot.docs.map((doc) => ({
      id: doc.id,
     ...(doc.data() as Omit<Todo, "id">),
    }))
      setTodos(fetchedTodos)
    }
    fetchTodos()

  },[]
  )
  return(
    <>

    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={todos} />
    </div>
  
  </>
  )
}
)