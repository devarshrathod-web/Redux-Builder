import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { store } from './Store';

function App() {
const datafromStore = store;
  const [state,setState] = useState(0)

   function myFun()
  {
    console.log(datafromStore.dispatch({type:"INCREMENT"}))
    console.log(datafromStore.getState().count)
  }
  function decrementFun() {
    datafromStore.dispatch({ type: "DECREMENT" });
  }

  datafromStore.subscribe(()=>{
    console.log("hello")
    setState((prev)=>prev+1)})

  return (
    <>
          <h1>Count : {datafromStore.getState().count}</h1>
          <button onClick={myFun}>+</button>
            <button onClick={decrementFun}>-</button>
    </>
  )
}

export default App
