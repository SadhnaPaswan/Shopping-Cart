
import React from 'react'
import Navbar from "./components/Navbar";
import{Routes,Route} from "react-router-dom";
import Home from './pages/Home';
import Cart from './pages/Cart';
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
   <div>
     <div>
     <Navbar/>
    </div>
   <Routes>
    <Route path="/" element={<Home/>}></Route>
    <Route path="/cart" element={<Cart/>}></Route>
   </Routes>
   <Toaster position="top-right" reverseOrder={false} />
   </div>
  )
}

export default App

