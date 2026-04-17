import React from 'react'
import './App.css'

function App() {


  const [num, setNum] = React.useState(0)


  function genrateNum() {
    const randomNum = Math.floor(Math.random() * 10000) + 1
    setNum(randomNum)
  }
  return (
    <div  className='main'>

      <h3  className='h3'>Random number</h3>
      <button onClick={genrateNum} className='btn' >Generate A NUM</button>
      <h1 className='h1res' > {num}</h1>
    </div>
  )
}

export default App