import { configureStore } from "@reduxjs/toolkit";
import counterSlicess from "../features/Counter/CounterSlice";
import todoReducer from "../features/Counter/TodoSlice";
//  import { composeWithDevTools } from '@redux-devtools/extension'
import { productApi } from "./service/dummyData";
import { setupListeners } from "@reduxjs/toolkit/query";

export const store = configureStore({
  reducer: {
    counter: counterSlicess,
    todoss: todoReducer,
    // [productApi.reducerPath]: productApi.reducer,
  },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(productApi.middleware),
//   // composeWithDevTools
});
// setupListeners(store.dispatch)
