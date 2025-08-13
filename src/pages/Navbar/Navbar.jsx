import React from 'react'
import { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';
import { Link ,useNavigate} from 'react-router-dom';

export default function Navbar() {
   const [search,setSearch]=useState('')
   const navigate =useNavigate()
   const handelSearch=(e)=>{
    e.preventDefault()
    if(search.trim()){
      navigate(`/search?query=${search.trim()}`)
      setSearch('')
    }
   }
  return (
   <div className="bg-white shadow-md">
  <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">
         Taste the World
        </Link>
        
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li><Link to="/">Home</Link></li>
          
         
          <li><Link to="/category">Category</Link></li>
          <li><Link to="/favourites">Favourites</Link></li>
        </ul>

        
        <form  onSubmit={handelSearch} className="flex items-center gap-2">
          <input type="text" className="border px-2 py-1 rounded" placeholder="Search..."
           value={search}
           onChange={(e)=> setSearch(e.target.value)} />
           <button type='submit'><AiOutlineSearch className='text-xl' /></button>
          
        </form>
      </div>
    </div>
  );
}