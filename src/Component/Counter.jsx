import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  decrementByAmount,
  reset,
} from "../features/Counter/CounterSlice";
import { useState } from "react";
// import { useGetAllProductsQuery } from "../App/service/dummyData";


const Counter = () => {
  // const {data} = useGetAllProductsQuery();
  // console.log(data);

  let [val, setVal] = useState(0);

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const handleReset = () => {
    setVal(0);
    dispatch(reset());
  };
  //   console.log(dispatch);

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <input
        type="number"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <button onClick={() => dispatch(incrementByAmount(+val))}>
        IncrementByVal
      </button>
      <button onClick={() => dispatch(decrementByAmount(+val))}>
        DecrementByVal
      </button>
      <button onClick={handleReset}>reset</button>

      {/* {res.map(product => <p> {product.title}</p>)} */}
    </>
  );
};

export default Counter;
