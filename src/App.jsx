
import { useState } from "react";

function App(){
  const [task,setTask] = useState("")
  const [todos,setTodos] = useState([])

 const addTodo = ()=>{
  if(task ==="") return;
  setTodos([...todos,task]);
  setTask("");
 };
 const removeTodo=(index)=>{
  const newTodo = todos.filter((__,i)=>i !==index)
  setTodos(newTodo)
 }



  return(
    
    <div className="text-center mt-30">
      <h1 className="text-4xl font-bold mb-8">Simple Todo App</h1>
    
      <input type="text"
      value={task} 
      placeholder="Enter task here"
      className="bg-gray-300 rounded px-2 py-1 pr-8"
      onChange={(e)=>{setTask(e.target.value)}}
      />
      <button onClick={addTodo} className="bg-blue-500 mx-3 px-2 py-1 rounded font-black">Add</button>
      <ul className="mt-15 ml-22">
        {todos.map((todo,index)=>(
          <li key={index} className="px-3 font-semibold text-xl">{todo}
          
          <button onClick={()=>removeTodo(index)} className="font-bold px-1 ml-15 mb-4 rounded bg-blue-500 ">Delete</button>
 </li>
        ))}
      </ul>
    
   </div>
  )
}
export default App;












