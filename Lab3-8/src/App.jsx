import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState(["Buy groceries", "Clean the house", "Study React"]);
  
  const addTask = () => {
    setList([...list, input]);
    setInput("");
  };
  
  return (
    <div>
      <h1>My Task List</h1>
      <p>Total tasks: {list.length}</p>
      <input 
        type="text" 
        placeholder="Enter a task..." 
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
      <ul>
        <li>{list[0]}</li>
        <li>{list[1]}</li>
        <li>{list[2]}</li>
      </ul>
    </div>
  )
}

export default App