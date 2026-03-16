import { Todos } from "../molecules/Todos"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

export const Index = ()=>{
  const navigate = useNavigate()
  const handleNew = ()=>{
    navigate("/new")
  }
  return (
    <div className="index-container">
      <div className="flex">
        <Button onClick={handleNew} className="left ml-4 rounded bg-yellow-400 hover:bg-yellow-500">新規作成</Button>
      </div>
      <Todos />
    </div>
  )
}