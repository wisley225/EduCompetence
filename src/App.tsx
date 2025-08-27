import { useState } from 'react'
import Certification from './certification'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <div>
   <Certification/>
   </div>
    </>
  )
}

export default App
