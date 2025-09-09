import { useState } from "react";
import Search from "./Search/Search";

const App = () => {

  const [input, setInput] = useState("")
  const [query, setQuery] = useState("")
  const [tasks, setTasks] = useState([])

  const filtered = tasks.filter((task) =>(
    task.taskName.toLowerCase().includes(query.toLowerCase())
  ))

  const addTask = () =>{
    if(!input || input.trim() === "")return

    const newTask = {
      id : Date.now(),
      taskName : input
    }

    setTasks([...tasks, newTask])
    setInput("")
  }
  return ( 
    <div className="cont">
      <h2>To Do</h2>
      <div className="add">
        <input type="text" value ={input} onChange={(e) => setInput(e.target.value)}/>
        <button onClick={addTask}>Add</button>
        {input}
        <Search query = {query} setQuery = {setQuery}/>

        {
          filtered.map((task) => (
            <li>{task.taskName}</li>
          ))
        }
      </div>
    </div>
   );
}
 
export default App;