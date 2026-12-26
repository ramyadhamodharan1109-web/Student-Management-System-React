import React, { useEffect, useState } from 'react'

const Student = () => {

  let [students,setStudents]=useState([])

  let [search, setSearch]=useState("")

  useEffect(()=>{
  let data =localStorage.getItem("student")
  console.log(data);
  
  setStudents(JSON.parse(data))
  },[])

  let updatedStudent = students.filter((ele)=>{
    return ele.sname.toLowerCase().includes(search.toLowerCase())
  })
  return (
  <div className="studentList">
 <h1>Student List</h1>
    <header>
     <input type="text" placeholder='search' value={search} onChange={(e)=>setSearch(e.target.value)} />
      <button>search</button> 
    </header>

    <table>
      <tr>
        <th>Sname</th>
        <th>Semail</th>
        <th>Sage</th>
        <th>phNo</th>
        <th>dept</th>
        <th>edit</th>
        <th>delete</th>
      </tr>
<tbody>
  {
    updatedStudent.length >0 && updatedStudent.map((ele)=>{
      return <tr>
      <td >{ele.sname}</td>
      <td >{ele.sage}</td>
      <td >{ele.semail}</td>
      <td >{ele.phNo}</td>
      <td >{ele.dept}</td>
      <td><button>edit</button></td>
      <td><button className='del'>delete</button></td>

      </tr>
    })
  }
</tbody>

    </table>

  </div>
  )
}

export default Student
