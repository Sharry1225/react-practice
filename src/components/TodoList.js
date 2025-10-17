import React, { use, useRef, useState } from "react";
import { useEffect } from "react";

function TodoList() {
  const [addtask, setAddtask] = useState("");
  const [showtask, setShowtask] = useState([]);

  const [count, setCount] = useState(0);
  const nowcount = useRef(0);
  const Valuechange = (e) => {
    setAddtask(e.target.value);
  };

  const Addtask = () => {
    if (addtask.trim() === "") return;
    setShowtask([...showtask, addtask]);
    setAddtask("");
  };

  const delteTask = (index) => {
    const updateTasks = showtask.filter((_, i) => i !== index);
    setShowtask(updateTasks);
  };
  
  useEffect(() => {
    nowcount.current = nowcount.current + 1;
  }, [count]);
  

  return (
    <>
      <input
        type="text"
        name="list"
        value={addtask}
        onChange={Valuechange}
      ></input>
      <button onClick={Addtask}>Add Task</button>
      <ul className="Ul">
        {showtask.map((showtas, index) => (
          <li key={index}>
            {showtas}
            <button onClick={() => delteTask(index)}>X</button>
          </li>
        ))}
      </ul>
      <div>
        <h1>Count {count}</h1>
        <h2>Component re-rendered: {nowcount.current} times</h2>
        <button onClick={() => setCount(count + 1)}>Increase count</button>
      </div>
    </>
  );
}

export default TodoList;
