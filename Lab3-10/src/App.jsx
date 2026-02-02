import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState(["Buy groceries", "Clean the house", "Study React"]);
  const [isUrgent, setIsUrgent] = useState(false);
  
  const addTask = () => {
    if (input.trim()) {
      setList([...list, input]);
      setInput("");
    }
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
      <label>
        <input 
          type="checkbox" 
          checked={isUrgent}
          onChange={(e) => setIsUrgent(e.target.checked)}
        />
        Urgent
      </label>
      <ul>
        {list.map((item, index) => (
          <li key={index} style={{ color: isUrgent ? "red" : "black" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App