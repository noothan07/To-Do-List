import React from "react";

export default function TaskItem({TaskName,DeleteTask,CompletedTask,completed}){

    return(
        <>
              <li className="task d-flex justify-content-between">
        <span className="task-text"
          style={{
            textDecoration: completed ? "line-through" : "none",
            color: completed ? "black" : "white"
          }}
        >
          {TaskName}
        </span>
        <div className="task-buttons d-flex justify-content-end">
          {!completed && (
            <button className="btn-grad btn-sm btn-success" onClick={() => CompletedTask(TaskName)}>complete</button>
          )}
          <button className="btn-grad1 btn-sm btn-danger" onClick={() => DeleteTask(TaskName)}>delete</button>
        </div>
      </li>
        </>
    );
}