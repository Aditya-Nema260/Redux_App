import { configureStore } from "@reduxjs/toolkit";
import  counterSlicess  from "../features/Counter/CounterSlice";
import todoReducer from "../features/Counter/TodoSlice";

export const store = configureStore({
    reducer:{
        counter:counterSlicess,
        todoss : todoReducer
    }
})