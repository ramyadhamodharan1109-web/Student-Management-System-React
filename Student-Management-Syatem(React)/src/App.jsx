
import {BrowserRouter,Routes,Route, NavLink} from "react-router-dom"
import Home from "./Component/Home"
import Student from "./Component/Student"
import DashBoard from "./Component/DashBoard"


function App() {


  return (
    <>

     <BrowserRouter>
     <nav>
      <h2>SMS</h2>
      <ul>
       <li><NavLink to="/">Home</NavLink></li>
       <li><NavLink to="/student"> Student</NavLink></li>
       <li><NavLink to="/dashboard"> DashBoard</NavLink></li>

      </ul>
     </nav>
     <Routes>
     <Route path="/" element={<Home/>}></Route>
     <Route path="/student" element={<Student/>}></Route>
     <Route path="/dashboard" element={<DashBoard/>}></Route>
     </Routes>
     
     </BrowserRouter>
    </>
  )
}

export default App
