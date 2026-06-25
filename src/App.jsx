import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Students from './component/Student'
import Courses from './component/Courses'
import Courses1 from './component/Courses1'
import PropsParent from './component/PropsParent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Students/>
    <Courses/>
    <Courses1/> */}
    <PropsParent />
    
    </>
  )
}

export default App

// react
// react features
// virtual dom
// babel
// spa(single page application)
// jsx
// why the comp name should be in caps?

