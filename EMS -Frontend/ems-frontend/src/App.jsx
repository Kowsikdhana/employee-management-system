import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import ListEmployeeComponent from './Component/ListEmployeeComponent'
import HeaderComponent from './Component/HeaderComponent'
import FooterComponent from './Component/FooterComponent'
import EmployeeComponent from './Component/EmployeeComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
      

  return (
    <>
    <BrowserRouter>
    <HeaderComponent/>
    <Routes>
      //http://localhost:5173
      <Route path='/' element={<ListEmployeeComponent/>}></Route>

      //http://localhost:5173/employees
      <Route path='/employees' element={<ListEmployeeComponent/>}></Route>

      //http://localhost:5173/add-employee
      <Route path='/add-employee' element={<EmployeeComponent/>}></Route>

      //http://localhost:5173/update-employee
      <Route path='/update-employee/:id' element={<EmployeeComponent/>}></Route>
    </Routes>
    <FooterComponent/>
    </BrowserRouter>
    </>
  )
}

export default App
