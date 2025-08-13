
import './index.css'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Navbar from './pages/Navbar/Navbar'
import Recipe from './pages/Recipe/Recipe'
import Category from './pages/Category/Category'
import Favourites from './pages/Favorites/Favourites'
import Search from './pages/Search/Search'

function App() {
  

  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/search' element={<Search/>}/>
      <Route path='/recipe/:id'element={<Recipe/>}/>
      <Route path='/Category' element={<Category/>}/>
      <Route path='/Favourites' element={<Favourites/>}/> 
    </Routes>
      
    </>
  )
}

export default App
