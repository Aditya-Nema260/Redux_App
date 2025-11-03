import React, { useState } from "react";
import { addTodo, deleteTodo } from "../features/Counter/TodoSlice";
import { useDispatch, useSelector } from "react-redux";

const SimpleTodo = () => {
  const [todoText, setTodoText] = useState("");
  const todos = useSelector((state) => state.todoss.todos);

  const dispatch = useDispatch();

  function handleTodo() {
    dispatch(addTodo(todoText));
    console.log(todoText);

    setTodoText("");
  }
  // console.log("toooodos", todos);
  return (
    <div style={{width:"50%", textAlign:"center",padding: "20px"}} >
      <input
      style={{marginLeft:"45px",padding:"8px",background:"#d3e7eb"}}
        type="text"
        value={todoText}
        onChange={(e) => setTodoText(e.target.value)}
      />
      <button style={{marginLeft:"25px"}} onClick={handleTodo}>addTodo</button>

      <ul >
        {todos.length ? (
          todos.map((todo, index) => (
            <div style={{display:"flex", gap: "10px"}}>
              <li style={{ borderRadius:"4px",padding: "4px", listStyle: "none", margin : "4px", width : "100%", background : "#d9d9d9"}}>{todo.toUpperCase()}</li>{" "}
              <button onClick={() => dispatch(deleteTodo(index))}>
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>currently no todos</p>
        )}
      </ul>
    </div>
  );
};

export default SimpleTodo;
