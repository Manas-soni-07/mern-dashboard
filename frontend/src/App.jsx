import React from 'react'
import "./App.css"
import Register from './pages/Register';
import {  Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import DashBoard from './pages/DashBoard';
import Lead from './pages/Lead';
import Employee from './pages/Employee';

function App() {
  return (
    <>
    <Routes >
     <Route  path='/login' element={<Login />}/>
     <Route path='/' element={<Register />}/>
     <Route path='/dashBoard' element={<DashBoard />}/>
     <Route path='/lead' element={<Lead />} />
     <Route path='/employee' element={<Employee />} />
    </Routes>
    </>
  )
}

export default App;
