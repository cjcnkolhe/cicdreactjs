import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './templates/Header'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import ViewProduct from './Products/ViewProduct'
import AddProduct from './Products/AddProduct'
import ErrorMessage from './templates/ErrorMessage'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import EditComponent from './Products/EditComponent'
import LoginForm from './Products/LoginForm'

function App() {
 
  return (
    <>
    <BrowserRouter>
     <div>      
             <Header></Header>
           
                <Routes>
                    <Route path='/' element={<LoginForm></LoginForm>}></Route>
                   <Route path='addproduct' element={<AddProduct></AddProduct>}></Route>
                   <Route path='viewproduct' element={<ViewProduct></ViewProduct>}> </Route>
                   
                   <Route path='*' element={<ErrorMessage></ErrorMessage>}></Route>
                   <Route path='edit/:id' element={<EditComponent></EditComponent>}></Route>
                  
                </Routes>
    
     </div>
    </BrowserRouter>
    </>
  )
}

export default App
