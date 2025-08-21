import { useState } from "react"
import Header from "./components/Header";
import Tasks from "./components/Tasks";

const App = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: 'Eat',
      day: 'February 5th at 2:30pm',
      reminder: true
    },
    {
      id: 2,
      text: 'Sleep',
      day: 'February 6th at 1:30pm',
      reminder: true
    },
    {
      id: 3,
      text: 'Code',
      day: 'February 7th at 12:30pm',
      reminder: false
    }
  ])

  // Function to delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // T

  return (
    <div className="container">
      <Header title='Task Tracker'/>
      {tasks.length > 0 ? (
        <Tasks tasks={tasks} onDelete={deleteTask}/>
      ) : (
        'No Tasks to Show'
      )}
    </div>
  )
};

export default App;
