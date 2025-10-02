import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import { Routes,Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import MyNavbar from './components/Navbar';
import List from './pages/List';
import Home from './pages/Home';
import Profile from './components/Profile';
import BookDetails from './pages/BookDetails';
import Orders from './pages/Orders';

const App = () => {
  return (
    <div >
      <MyNavbar></MyNavbar>
       <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/register' element={<Register></Register>}></Route>
        <Route path='/book/list' element={<List></List>}></Route>
        <Route path='/profile' element={<Profile></Profile>}></Route>
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path='/book/orders' element={<Orders></Orders>}></Route>
       </Routes>
    </div>
  )
}

export default App