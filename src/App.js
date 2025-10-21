import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Dasbhoard from './Components/Dashboard'
import Income from './Components/income'
import Expense from './Components/Expense'
import Navbar from './Components/Navbar'
import Todo from './Todo'
import './App.css'


const App = () => {
  
  return (
    <>
    <Navbar></Navbar>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/dashboard' element={<Dasbhoard/>} />
      <Route path="/income" element={<Income/>}/>
      <Route path='/expense' element={<Expense/>}/>
      <Route path='/todo' element={<Todo/>}/>
    </Routes><br></br>
    
    
    </>
  )
}

export default App 