import { ArrowRight, ChevronDown, ShoppingCart } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate} from 'react-router-dom'
import Homes from '../Components/Homes'


const Navbar = ({item, setCart}) => {
      let redirect = useNavigate()
   const[show,setShow] = useState(false) 
  return (
    <div>
        <div className="w-full bg-gray-100 border-b ml-[-10px] border-gray-200 py-2 text-center text-sm">
    Get weekly updates with our
    <span className="underline cursor-pointer"> Newsletter</span>
  </div>
  {show? <Homes setShow={setShow}/> : <></>}
 
  <nav className="flex items-center justify-between px-40 py-2 bg-white">

   
    <div className="text-2xl font-bold">
      Press.hub
    </div>

  
    <ul className="flex items-center gap-9 text-[15px] text-neutral-700 font-medium">
      <li className="flex items-center gap-1.5 cursor-pointer">
        <Link
         onMouseEnter={()=> {
         setShow(true)        
        }}
        // onMouseLeave={()=> setShow(false)} 
        to="">Home </Link>
        <ChevronDown size={18} 
        onMouseEnter={()=> {
          
          setShow(true)
         
        }}
    //     onMouseLeave={()=> setShow(false)} 
    //     className={`transition duration-300 ${
    //   show ? "rotate-180" : "rotate-0"
    // }`}
    />
        
      </li>
      <li className="cursor-pointer"> <Link to="Articles">Articles </Link></li>
      <li className="cursor-pointer"> <Link to="Categories">Catagories </Link></li>
      <li className="cursor-pointer"> <Link to="About">About </Link></li>
      <li className="cursor-pointer"> <Link to="Shop">Shop</Link></li>
    </ul>

   
    <div className="flex items-center gap-10">

   
      <div onClick={()=> setCart(true) } className="flex items-center gap-2 text-[15px] font-medium cursor-pointer">
          <ShoppingCart size={20} /> Cart ({item})
      </div>

      
     <Link to="Contact"> <button className="bg-black text-white px-4 py-3 rounded-xl text-[15px] font-semibold flex items-center gap-2 hover:bg-gray-900 transition">
        Contact 
       <ArrowRight />
      </button></Link>

    </div>
  </nav>
    </div>
  )
}

export default Navbar