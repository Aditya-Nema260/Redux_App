import React, { useState, useEffect, useRef } from "react";
import { addTodo, deleteTodo,deleteTodoAll } from "../features/Counter/TodoSlice";
import { useDispatch, useSelector } from "react-redux";

const SimpleTodo = () => {
  const [todoText, setTodoText] = useState("");
  const [isEmpty, setIsEmpty] = useState(false);
  const todos = useSelector((state) => state.todoss.todos);

  const dispatch = useDispatch();
  const inputRef = useRef();

  function handleTodo() {
    if (todoText.trim().length < 1) {
      setIsEmpty(true);
      return <p>hello</p>;
    }
    dispatch(addTodo(todoText));
    setIsEmpty(false);
    console.log(todoText);

    setTodoText("");
  }
  function handleTodoOnEnter(e) {
    if (e.key == "Enter") {
     handleTodo()
    }
  }

  useEffect(() => {
    // if (inputRef.current) {
    inputRef.current.focus();
    // }
  }, [todoText]);
  // console.log("toooodos", todos);
  return (
    <div style={{ width: "50%", textAlign: "center", padding: "20px" }}>
      <input
        style={{ marginLeft: "45px", padding: "8px", background: "#d3e7eb" }}
        ref={inputRef}
        type="text"
        value={todoText}
        // onMouseOver={() => dispatch(deleteTodoAll())}
        onKeyDown={handleTodoOnEnter}
        onChange={(e) => setTodoText(e.target.value)}
      />
      <button style={{ marginLeft: "25px" }}  onClick={handleTodo}>
        addTodo
      </button>
      {/* <button  onMouseOver={handleTodo} >---</button> */}
      {isEmpty ? <p style={{ color: "red" }}>Please Enter Valid Todo</p> : ""}

      <ul>
        {todos.length ? (
          todos.map((todo, index) => (
            <div style={{ display: "flex", gap: "10px" }}>
              <li key={index}
                style={{
                  borderRadius: "4px",
                  padding: "4px",
                  listStyle: "none",
                  margin: "4px",
                  width: "100%",
                  background: "#d9d9d9",
                }}
              >
                {todo.toUpperCase()}
              </li>{" "}
              <button onClick={() => dispatch(deleteTodo(index))}>
                Del
              </button>
              <button  onMouseOver={() => dispatch(deleteTodo(index))}>
                ----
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
