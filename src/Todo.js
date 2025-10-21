import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Todo.css'
import {  FaTrash,  FaEdit } from 'react-icons/fa'

const Todo= () => {
  const [sno, setSno] = useState('')
  const [type, setType] = useState('')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [list, setList] = useState([])
  const [oper, setOper] = useState('insert')
  
  
  
    const dis=(e)=>{
    if(e.target.id==="t1")
    setSno(e.target.value)
    if(e.target.id==="t2")
    setType(e.target.value)
    if(e.target.id==="t3")
    setDescription(e.target.value)
    if(e.target.id==="t4")
    setAmount(e.target.value)
    if(e.target.id==="t5")
    setDate(e.target.value)
  } 
  
//Clear Form 
  const clearForm = () => {
    setSno('')
    setType('')
    setDescription('')
    setAmount('');
    setDate('')
    setOper('insert')
    document.getElementById('t1')?.focus()
  }


  const api = 'http://localhost:2222'

  //  Fetch All Records 
  const fetchAll = () => {
    axios.get(`${api}/list`).then((res) => {
    setList(res.data)
  }).catch((err) =>{
  console.log('Fetch error:', err)})
  }

  useEffect(() => {
    fetchAll()
  }, [])

  // DB Operations 
  const dbOperation = () => {
    const data = { sno, type, description, amount, date }
 if (oper === 'insert') 
  {
    axios.post(`${api}/insert`, data).then((res) =>{
    fetchAll()
    clearForm()
    }).catch((err) => {
    setList(err)
    console.log('Insert error:', err)})
    }

 if (oper === 'update') 
  {
 axios.put(`${api}/update`,data).then((res) =>{
  fetchAll()
  clearForm()
 }).catch((err) => {
  setList(err)
  console.log('Update error:', err.toStringfy())})
    }

 if (oper === 'search') 
  {
axios.get(`${api}/search /${sno}`,data).then((res) => {
setList(res.data)
}).catch((err) => {
  setList(err)
console.log('Search error:', err.toStringfy())
})
}

if (oper === 'delete') 
  {
axios.delete(`${api}/delete/${sno}`,data).then((res) => {
setList(res.data)
fetchAll()
clearForm()
}).catch((err) => {
  setList(err)
  console.log('Delete error:', err.toStringfy())
})
  }
  }

 //  Edit Record 
const editRecord = (item) => {
setSno(item.sno)
setType(item.type)
setDescription(item.description)
setAmount(item.amount)
setDate(item.date?.slice(0, 10))
setOper('update')
  }

  //  Delete Record
const deleteRecord = (sno) => {
    axios.delete(`${api}/delete/${sno}`).then((res) => {
      fetchAll()
   }).catch((err) => 
    console.log('Delete error:', err))
  }

   const navigate = useNavigate()
  return (
    <>
    <center>
      <div className="box-model">
        <h1 className='logo'>📋 To-do List</h1>
        <h2 className='mylogo'>Income & Expenses</h2>
      </div>
      <div className="box">
        <input type="number" id="t1" value={sno}  onChange={(e)=>dis(e)} placeholder="Sno"></input><br></br>
        <input type="text"   id="t2" value={type} onChange={(e)=>dis(e)} placeholder="Type(income/expense)"></input><br></br>
        <input type="text"   id="t3" value={description} onChange={(e)=>dis(e)} placeholder="Description"></input><br></br>
        <input type="number" id="t4" value={amount}  onChange={(e)=>dis(e)} placeholder="Amount"></input><br></br>
        <input type="date"   id="t5" value={date}  onChange={(e)=>dis(e)} placeholder='Date'/>
     <div className='buttons'>
    <button className="btn" onClick={dbOperation}>{oper === 'update' ? 'Update' : 'Add'}</button>
<button className='hidden' onClick={() => setOper('search') & dbOperation()}>Find</button>
<button className='hidden' onClick={() => setOper('delete') & dbOperation()}>Delete</button>
<button onClick={clearForm}>Clear</button>
</div>
</div>
</center>

<table border="1" className="table">
<thead>
  <tr>
  <th>Sno</th>
  <th>Type</th>
  <th>Description</th>
  <th>Amount</th>
  <th>Date</th>
  <th>Action</th>
  </tr>
  </thead>
    <tbody>
    {list.length > 0 ? (list.map((item) => (
    <tr key={item._id || item.sno}>
    <td>{item.sno}</td>
    <td>{item.type}</td>
    <td>{item.description}</td>
    <td>{item.amount}</td>
    <td>{item.date?.slice(0, 10)}</td>
    <td>
    <button onClick={() => editRecord(item)}><FaEdit></FaEdit>Edit</button>
    <button onClick={() => deleteRecord(item.sno)}><FaTrash></FaTrash> Delete</button>
    </td>
    </tr>
    )
  )
):
(
<tr>
<td colSpan="6">No records found</td>
</tr>
  )
  }
</tbody>
</table>
<div className='back-btn'>
<button onClick={() => navigate('/')}>Back</button>
</div>
    </>
  )
}

export default Todo


