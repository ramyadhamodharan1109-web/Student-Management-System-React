
import React, { useState } from 'react'


const Home = () => {
let [student,setStudent]=useState({
  sname:"",
  semail:"",
  sage:"",
  phNo:"",  
  dept:""
})

let {sname,semail,sage,phNo,dept}=student
let handleChange=(e)=>{
let{name,value}=e.target
setStudent({...student ,[name]:value})

}
let handleSubmit=(e)=>{
   e.preventDefault()

   console.log(sname,sage,phNo,semail,dept);
   
   //getting data from localStorage

   let arr =JSON.parse(localStorage.getItem("student")) || []
   console.log(arr);

   arr.push(student)
   //adding data in localStorage

  let arr1=localStorage.setItem("student",JSON.stringify(arr))
  console.log(arr1);
  


   console.log("Students added successfully");
   

   setStudent({
    sname:"",
  semail:"",
  sage:"",
  phNo:"",
  dept:""
   })
}
  return (
    <div className='homeContainer'>
      <div className="left">

      </div>
      <div className="right">
         <form action="">
          <input type="text" name="" id="" placeholder='enter your name' value={sname}  name="sname" onChange={handleChange}/>
          <input type="email" placeholder='Enter your mail'  value={semail} name='semail' onChange={handleChange}/>
          <input type="number" placeholder='enter your age'  value={sage} name='sage' onChange={handleChange}/>
          <input type="tel" placeholder='Enter your mobile number'  value={phNo} name='phNo' onChange={handleChange}/>
          <input type="text" placeholder='Enter your department' value={dept} name='dept'  onChange={handleChange}/>
          <button onClick={handleSubmit}>Register</button>
         </form>
      </div>
    </div>
  )
}

export default Home
