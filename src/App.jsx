
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Wishlist from './pages/Whishlist'
import Cart from './pages/Cart'
import View from './pages/View'

function App() {

  return (
    <>
    
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/view/:id' element={<View/>}/>
      {/*redirect to home according to invalid url */}
            <Route path='/*' element={<Navigate to={'/'}/>}/>

      
     </Routes>
    </>
  )
}

export default App
