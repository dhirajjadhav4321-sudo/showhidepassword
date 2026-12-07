import React, { useState } from 'react'

const App = () => {
  const [show,setshow]=useState(true)
  return (
    <div>
      <input type={show?"text":"password"} placeholder='enter the password here'>
      </input>
      <button onClick={()=>setshow(!show)}>
        {show?"show":"hide"}

      </button>

    </div>
  )
}

export default App