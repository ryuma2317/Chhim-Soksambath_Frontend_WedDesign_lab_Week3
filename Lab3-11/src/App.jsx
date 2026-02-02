import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState(["Buy groceries", "Clean the house", "Study React"]);
  
  const addTask = () => {
    if (input.trim()) {
      setList([...list, input]);
      setInput("");
    }
  };
  
  const deleteTask = (index) => {
    setList(list.filter((_, i) => i !== index));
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
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App