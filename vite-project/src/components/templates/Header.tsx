import { useNavigate } from "react-router-dom"

export const Header = ()=>{
  const navigate = useNavigate()
  const handleHome = ()=>{
    navigate("/")
  }
  return(
    <div className="fixed z-10 top-0 left-0 flex justify-between px-8 w-full h-16 bg-teal-400 items-center  border-b border-gray-300">
      <h2 onClick={handleHome}
       className="hover:cursor-pointer hover:opacity-60">
        Todo App</h2>
    </div>
  )
}