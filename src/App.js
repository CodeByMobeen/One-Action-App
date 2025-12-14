import React ,{useState} from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [input , setinput] = useState('')
  const {name, setName} = useState('john')

  function increment() {
    setCount(count + 1)
  }
  function decrement() {
    setCount(count - 1)
  }
  function reset() {
    setCount(0)
  }






  return (
    <div> 
      <h1>ONE ACTION APP</h1>
      <div className='a'>
        <h2 className='b'>YOUR MF NAME IS {name} {input} </h2>
        <input type='text' placeholder='enter your name' onChange={(e)=>setinput(e.target.value)} />

      <h2> Results:{count} {name} </h2>
      
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
      </div>
    
    </div>

  )
}

export default App