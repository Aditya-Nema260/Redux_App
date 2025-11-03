import React from "react";
import Counter from "./Component/Counter";
import { Provider } from "react-redux";
import { store } from "./App/store";
import SimpleTodo from "./Component/SimpleTodo";


const App = () => {
  return (
    <Provider store={store}>
      <div style={{display:"flex", flexWrap:"wrap", justifyContent:"center",alignItems:"center"}}>
        <Counter />
      <SimpleTodo/>
      </div>
    </Provider>
  );
};

export default App;
