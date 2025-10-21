import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaHome, FaChartPie, FaArrowDown, FaArrowUp} from 'react-icons/fa'
import '../Components/design.css'
import { FaClipboardList } from 'react-icons/fa6'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">💼 My Todo</div>
      <div className="nav-links">
        <NavLink to="/"><FaHome /> Home</NavLink>
        <NavLink to="/dashboard"><FaChartPie /> Dashboard</NavLink>
        <NavLink to="/income"><FaArrowUp /> Income</NavLink>
        <NavLink to="/expense"><FaArrowDown /> Expense</NavLink>
        <NavLink to="/todo"><FaClipboardList />Todo</NavLink>
      </div>
    </nav>
  )
}

export default Navbar



/*import React from 'react'
import { NavLink } from 'react-router-dom'
import '../Components/design.css'
const Navbar = () => {
      
   
  return (
    <>
  <nav className='navbar'>
  <div className='logo'>My Todo </div>
<div className='nav-links'>
<NavLink  to="/">Home</NavLink>
<NavLink  to="/dashboard">Dashboard</NavLink>
<NavLink  to="/income">Income</NavLink>
<NavLink to="/expense">Expense</NavLink>
</div>
</nav>
</>
  )
}

export default Navbar*/


