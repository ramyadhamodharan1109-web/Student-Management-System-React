import React, { useEffect, useState } from 'react'

export default function DashBoard() {

    let[student, setStudent]=useState([])

useEffect(()=>{
        let data=JSON.parse(localStorage.getItem("student")) || []
       
        
        setStudent(data)
    },[])

    let totalAge = student.reduce((acc,ele)=> acc+Number(ele.sage),0)
    console.log(totalAge);
    
    if (totalAge>0) {
        
        var avgAge = totalAge /student.length;
        console.log(avgAge);
        
    }

    let alldept =student.map((ele)=>ele.dept)
    console.log(alldept);

    let unique =[]
    alldept.map((dept)=>{
        if (!unique.includes(dept.toLowerCase())) {
            unique.push(dept)

        }
        console.log(unique);
        
    })
    
    
  return (
 
    <div className='dashboard'>
        <header>
       <div className="card">
        <h2>Total Deparment</h2>
        <h3>{unique.length}</h3>
</div>
 <div className="card">
        <h2>Total Student</h2>
      
        <h3>{student.length}</h3>
</div>

<div className="card">
    <h2>Avg Age</h2>
    <h3>19</h3>
</div>
</header>
    </div>
  )
}

