import React from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'

const Cart = () => {
    const { addToCart, cartItems, money, cart, setCart,  removeItem } = useOutletContext()
    let redirect = useNavigate()

    const subtotal = cartItems.reduce((total, item) => {
  return total + item.quantity * Number(item.price.replace("$", "").replace(" USD", ""))
}, 0)
    return (
        <div className='fixed inset-0 bg-black/40 flex items-center min-h-screen py-10 justify-center z-50'>

            <div className='bg-white w-[750px] rounded-3xl p-8 relative'>

                
                <button
                    onClick={() => setCart(false)}
                    className='absolute right-6 top-5 text-3xl'
                >
                    ×
                </button>

                <h1 className='text-2xl font-medium mb-8'>
                    Your Cart
                </h1>

               
                {
                   cartItems.length===0?   <div className='bg-neutral-100 flex items-center justify-center px-10 py-9 '>
                            <h1 className='text-neutral-600 font-medium text-xl'>No items found</h1>
                   </div>    :
                    cartItems.map((item, index) => {
                       return (
                         <div key={index} className='flex items-start justify-between border-b mt-2 pb-3'>

                            <div className='flex gap-5'>

                                <img
                                    src={item.img}
                                    alt=""
                                    className='w-35 h-27 rounded-xl object-cover'
                                />

                                <div>
                                    <h2 className='text-xl font-medium'>
                                        {item.name}
                                    </h2>

                                    <p className='mt-3 text-lg'>
                                        {item.quantity}
                                    </p>

                                    <button onClick={()=> removeItem(item.name)} className='text-red-500 mt-2 text-[20px]'>
                                        Remove
                                    </button>
                                </div>

                            </div>

                            <h2 className='text-xl font-medium'>
                                {item.price}
                            </h2>

                        </div>
                       )
                    })
                }

               
              {
                cartItems.length!==0?    <div className='flex items-center justify-between mt-6'>

                    <h1 className='text-xl font-semibold'>
                        Subtotal
                    </h1>

                    <h1 className='text-xl font-semibold'>
                        ${subtotal}.00 USD
                    </h1>

                </div>   :   <></>
              }

               
             {cartItems.length!==0?    <button className='w-full bg-black text-white py-3 rounded-2xl mt-6 text-lg font-medium'>
                    Continue to Checkout →
                </button>   :
                  <button onClick={()=> redirect("/Shop")} className='w-full bg-black text-white py-3 rounded-2xl mt-6 text-lg font-medium'>
                    Shop Now →
                </button>  }

            </div>

        </div>
    )
}

export default Cart