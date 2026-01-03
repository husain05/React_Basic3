import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PlusButton from './components/PlusButton'
import MinusButton from './components/MinusButton'
import ResetButton from './components/ResetButton'
import Card from './components/Card'
function App() {
  let minusBtn="-"
  let plusBtn="+"
  const [count,setCount]=useState(0)

  function plusChange(){
    setCount(count+1)
  }
  function minusChange(){
            setCount(count-1)
  }
  function resetChange(){
            setCount(0)
  }





  return (
   <Card>
    {/* <PlusButton plusbtn={plusBtn} setCount={setCount} />
    <div>{count}</div>
    <MinusButton minusBtn={minusBtn} setCount={setCount}/>
    <ResetButton setCount={setCount}/> */}


    <div>Increment and Decrement </div>
    <div>
      <span><button onClick={plusChange}>-</button></span>
      <span>{count}</span>
      <span><button onClick={minusChange}>+</button></span>
      <div><button onClick={resetChange}>Reset</button></div>
    </div>
   </Card>
  )
}

export default App
