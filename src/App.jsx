import { useState,useEffect} from 'react'
import './App.css'
import TaskItem from './components/TaskItem'

function App() {

  const [TaskName,setTaskName] = useState("")
  const [MyTask,setMyTask] = useState([])

    // Load tasks from localStorage when app loads
    useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) {
      setMyTask(storedTasks);
    }
  }, []);
    // Save tasks to localStorage whenever MyTask changes
   useEffect(() => {
    if (MyTask.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(MyTask));
    } else {
      localStorage.removeItem("tasks"); // clear if no tasks
    }
  }, [MyTask]);

  // recieve the input from user 
  function HandleInput(e){
    setTaskName(e.target.value)
  }

  // user input added to new task
  const AddTask = () => {
  if (TaskName.trim() === "") {
    showToast("Must add a task!!!", "danger");
    return;
  }
  // check if task already exists
  const exists = MyTask.some((task) => task.name.toLowerCase() === TaskName.toLowerCase());
  if (exists) {
    showToast("Task already exists!", "warning");
    setTaskName("");  // clear input
    return;
  }
  // add task if not duplicate
      const newTasks = [...MyTask,{ name: TaskName, completed: false },
    ].sort((a, b) => a.completed - b.completed);
    setMyTask(newTasks);
    showToast("Task added successfully!", "success");
    setTaskName("");
  };


    // delete the task
    const DeleteTask = (taskName) => {
    const updatedTasks = MyTask.filter((task) => task.name !== taskName);
    setMyTask(updatedTasks);
    showToast("Deleted the task", "danger");
  };


   // completed tasks
  const CompletedTask = (taskName) => {
    const updatedTasks = MyTask.map((task) =>
      task.name === taskName ? { ...task, completed: true } : task
    ).sort((a, b) => a.completed - b.completed);
    setMyTask(updatedTasks);
    showToast("Completed the task", "success");
  };

  function showToast(message, type = "primary", delay = 1000) {
  const toastEl = document.getElementById("liveToast");
  const toastBody = toastEl.querySelector(".toast-body");

  // Update message + color
  toastBody.textContent = message;
  toastEl.className = `toast align-items-center text-bg-${type} border-1`;

  // Show toast with auto-hide after "delay" ms
  const toast = new window.bootstrap.Toast(toastEl, { delay, autohide: true });
  toast.show();
  }


  return (
    <>
      <div className='Main-body d-flex justify-content-center align-items-center'>
        <div className="todoList-container " >
          <h3>To Do List</h3>
          <div>
            <div className='todo-list-input d-flex justify-content-between '>
            <div className="form-floating w-75">
              <input type="text" className="form-control" id="floatingInput" placeholder='' 
              onChange={(e) => HandleInput(e)} value={TaskName} required/>
              <label htmlFor="floatingInput">enter your task</label>
            </div>
            <button className='btn btn-primary w-25' id='button' onClick={() => AddTask() }>ADD TASK</button>
            </div>
            <hr />
            <div className='tasks'>
            <ul className='task-list'>
              {
                MyTask.map((task,index) =>
                  <TaskItem key={index} TaskName={task.name} DeleteTask={DeleteTask} CompletedTask={CompletedTask} completed={task.completed} />
              )
              }
            </ul>
              
            </div>      
          </div>
        </div>
      </div>
 
        { /*toast container*/}
          <div className="toast-container position-fixed bottom-0 end-0 p-3">
        <div 
          id="liveToast" 
          className="toast align-items-center text-bg-danger border-0" 
          role="alert" 
          aria-live="assertive" 
          aria-atomic="true"
        >
          <div className="d-flex">
            <div className="toast-body">
              Task already exists!
            </div>
            <button 
              type="button" 
              className="btn-close btn-close-white me-2 m-auto" 
              data-bs-dismiss="toast" 
              aria-label="Close"
            ></button>
          </div>
        </div>
      </div>
    </>   
  );
}

export default App
