import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Components/home.css'
const Home = () => {
  const navigate = useNavigate()
  return (
       <div className='home-container'>
        <h1>Welcome to Todo List✅</h1>
        <p>Manage your income & expenses </p>
        <button onClick={() => navigate('todo',{replace: true})}> Go todo list</button>
    </div>
  )
}

export default Home   