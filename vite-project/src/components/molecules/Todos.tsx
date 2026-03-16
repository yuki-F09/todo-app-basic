import type { Todo } from "../../types/type"

import { columns } from "../atoms/table-components/Colmns"
import { DataTable } from "../atoms/table-components/Table"
import { getDocs, collection, doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase';
import { useEffect } from "react";
import { useState } from "react";


export const Todos = ()=>{
  const [todos, setTodos] = useState<any[]>([])

  useEffect(()=>{
    const fetchTodos = async ()=>{
      const querySnapshot = await getDocs(collection(db, "todos"));
      const todos = querySnapshot.docs.map((doc) => ({
      id: doc.id,
     ...doc.data(),
    }))
      todos.map((todo)=>{
        console.log(todo)
      });
      setTodos(todos)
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
