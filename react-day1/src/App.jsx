import { useState } from "react";
import "./App.css";

function App() {

  const [addTask,setaddTask] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

    const adddTask = () =>{
      if(tasks.trim() === "")
        return;
      setTasks([...tasks,task]);

      setTask("");
    }

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div>
          <h1>Task Manager</h1>
          <p>Plan • Focus • Get it Done</p>
        </div>

        <button className="theme-btn">☾</button>
      </header>


      {/* ADD TASK */}
      <section className="task-form">

        <div className="input-box">
          <label>Task Name</label>

          <input 
          type="text"
            placeholder="Enter task name..."
          value={task}
          onChange={(e)=>{
            setTasks(e.target.value)
          }}
          onKeyDown={(e) =>{
            if(e.key === "Enter"){
              adddTask();
            }
          }}
            
          />
        </div>

        <div className="input-box">
          <label>Category</label>

          <select>
            <option>Study</option>
            <option>Project</option>
            <option>Personal</option>
            <option>Health</option>
          </select>
        </div>

        <button className="add-btn" onClick={()=>{
          setaddTask(addTask + 1);
        }}>
          + Add Task
        </button>

      </section>


      {/* SUMMARY */}
      <section className="summary">

        <div className="summary-card">
          <span>Pending</span>
          <strong>4</strong>
        </div>

        <div className="summary-card">
          <span>Completed</span>
          <strong>2</strong>
        </div>

        <div className="summary-card">
          <span>Total Tasks</span>
          <strong>{addTask}</strong>
        </div>

      </section>


      {/* TASK AREA */}
      <section className="task-area">

        {/* PENDING */}
        <div className="task-column" >

          <h2>Pending Tasks</h2>

          {tasks.map((task,index) => (<div className="task-card">

            <div>
              <h3>Learn React Hooks</h3>
              <span className="tag study">Study</span>
            </div>

            <div className="task-actions">
              <button>✓</button>
              <button>Edit</button>
              <button>Delete</button>
            </div>

          </div>
          ))}


          <div className="task-card">

            <div>
              <h3>Build Task Manager UI</h3>
              <span className="tag project">Project</span>
            </div>

            <div className="task-actions">
              <button>✓</button>
              <button>Edit</button>
              <button>Delete</button>
            </div>

          </div>


          <div className="task-card">

            <div>
              <h3>Practice Java DSA</h3>
              <span className="tag study">Study</span>
            </div>

            <div className="task-actions">
              <button>✓</button>
              <button>Edit</button>
              <button>Delete</button>
            </div>

          </div>


          <div className="task-card">

            <div>
              <h3>Complete Assignment</h3>
              <span className="tag personal">Personal</span>
            </div>

            <div className="task-actions">
              <button>✓</button>
              <button>Edit</button>
              <button>Delete</button>
            </div>

          </div>

        </div>


        {/* COMPLETED */}
        <div className="task-column">

          <h2>Completed Tasks</h2>

          <div className="task-card completed">

            <div>
              <h3>HTML & CSS Practice</h3>
              <span className="tag study">Study</span>
            </div>

            <button className="delete-btn">
              Delete
            </button>

          </div>


          <div className="task-card completed">

            <div>
              <h3>Responsive Design</h3>
              <span className="tag project">Project</span>
            </div>

            <button className="delete-btn">
              Delete
            </button>

          </div>

        </div>

      </section>


      {/* CLEAR ALL */}
      <button className="clear-btn">
        Clear All Tasks
      </button>

    </div>
  );
}

export default App;