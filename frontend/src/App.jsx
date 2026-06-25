import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddProduct from './components/Addproduct'
import ViewProduct from './components/viewproduct'
import EditProduct from './components/editproduct'
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AddProduct/>} />
          <Route path='/view' element={<ViewProduct/>} />
          <Route path='/edit-product/:id' element={<EditProduct/>
          } />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App