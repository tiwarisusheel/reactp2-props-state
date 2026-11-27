import React, { useState } from 'react'

// console.log(React)

const App = () => {
  const [count, setCount] = useState(0);
  console.log("component rendring.....")
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increament</button>
    </div>
  )
}

export default App