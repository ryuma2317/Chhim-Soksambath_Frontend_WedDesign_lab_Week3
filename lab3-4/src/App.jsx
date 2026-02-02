import './App.css'

function App() {
  const tasks = ["Buy groceries", "Clean the house", "Study React"];
  
  return (
    <div>
      <h1>My Task List</h1>
      <p>Total tasks: {tasks.length}</p>
      <input type="text" placeholder="Enter a task..." />
      <button>Add Task</button>
      <ul>
        <li>{tasks[0]}</li>
        <li>{tasks[1]}</li>
        <li>{tasks[2]}</li>
      </ul>
    </div>
  )
}

export default App