import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentInfo from './components/StudentInfo'
import TitleInfo from './components/TitleInfo'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <TitleInfo titleText="Welcome to FullStack Development - 1" subtitleText="React JS Programing Week 07 Lab exercise" />

      <StudentInfo name="Samuel Browne" id="101481884" college="George Brown College, Toronto" />
    </>
  )
}

export default App
