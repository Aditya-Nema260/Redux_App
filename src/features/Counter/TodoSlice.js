import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
};

export const todoSlice = createSlice({
  name: "Todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
      console.log("Payload : ", action.payload);

      console.log("State :", state.todos);
    },
    deleteTodo: (state, action) => {
      console.log("hello from delete");
      console.log(action.payload);
      console.log("State Todos");

      state.todos = state.todos.filter((todo, index) => {
        return action.payload !== index;       
      });
    },
    deleteTodoAll: (state) => {
    state.todos = []
    },
  },
});

export const { addTodo, deleteTodo,deleteTodoAll } = todoSlice.actions;

export default todoSlice.reducer;
