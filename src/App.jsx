import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Guess } from './components/guess a number'
import { Search } from "./components/search/index.jsx"
import './App.css'

let data = [
  {
    id: 1,
    name: "kevin",
    age: 21,
    role: "trainer"
  },
  {
    id: 2,
    name: "jessy",
    age: 20,
    role: "devops"
  },
  {
    id: 3,
    name: "mark",
    age: 31,
    role: "ui dev"
  },
  {
    id: 4,
    name: "marko",
    age: 21,
    role: "react"
  },
]
function App() {
  return (
    <>
      {/* <Guess/> */}
      <Search data={data} />
    </>
  )
}

export default App
