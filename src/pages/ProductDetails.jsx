import { ArrowRight } from 'lucide-react'
import React from 'react'
import { useOutletContext } from 'react-router-dom'
import Cart from '../Components/Cart'

const ProductDetails = () => {
  const { detail, price, money, img, addToCart, cartItems, setCartItems, setNum , cart, setCart} = useOutletContext()
  const qty = (event)=>{
       setNum(event)
  }
  return (
    <div className='flex w-full px-40  items-center justify-start gap-10 min-h-screen'>
      {cart? <Cart/> : <></>}
      < img className='h-[470px] w-[57%] object-cover' src={img} alt="" />

      <div className='flex flex-col items-start justify-center gap-4 ml-10'>
        <h1 className='text-6xl tracking-tight text-black font-medium'>{detail}</h1>
        <p className='text-[15px] text-neutral-500 font-medium'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
        <div className='flex items-center justify-start gap-3 text-black'>
          <h1 className="line-through text-3xl">{price}</h1>
          <h1 className='text-3xl font-medium'>{money}</h1>
        </div>
        <div className='flex items-center gap-3 mt-5'>
          <input onChange={(event)=>{
             qty(event.target.value) 
          }}
            type="number"

            min="1"
            defaultValue="1"
            className='w-16 h-12 border border-gray-300 rounded-xl 
    text-center text-lg font-medium outline-none'
          />
          <button onClick={() =>{
             addToCart({
              name: detail,
              price: money,
              img: img
            })
             
            setCart(true)
          }
         } className='bg-black text-white px-16 py-3 rounded-xl text-[15px] font-medium flex items-center gap-1 hover:bg-neutral-800'>Add to Cart <ArrowRight size={15} /></button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails