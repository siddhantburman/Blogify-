import { ArrowUpRight } from 'lucide-react'
import React from 'react'
import { useNavigate, useOutletContext, useParams } from 'react-router-dom'

const Shop = () => {
   let redirect = useNavigate()
  const{setDetail, setPrice, setMoney, setImg} = useOutletContext()
  const{product} = useParams()

  // setDetail(product)
  return (
   <section class="w-full mx-auto px-40 py-12">
    
 
    <h1 class="text-7xl font-bold font-[one] tracking-tight  text-center mb-14">
      My shop
    </h1>

    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

     
      <div class="group">
        <div onClick={()=>{
          const name = "Wealthify"
          const price1 = "$18.00 USD"
          const price2 = "$16.00 USD"
          setDetail(name)
          setPrice(price1)
          setMoney(price2)
          setImg("https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be3860e1183aa383ac183f_image-2.webp")
          redirect(`/product/${name}`)

        }} class="relative overflow-hidden">
          <img 
            src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be3860e1183aa383ac183f_image-2.webp"
            alt="Wealthify"
            class="w-full h-[380px] object-cover transition duration-500 group-hover:scale-105 group-hover:blur-sm"
          />

          <button
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   bg-white w-14 h-14 rounded-full flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition duration-300 shadow-md"
          >
            <ArrowUpRight />
          </button>
        </div>

        <div class="mt-3">
          <h3 class="text-lg font-semibold text-black">Wealthify</h3>

          <div class="flex items-center gap-3 text-sm mt-1">
            <span class="line-through text-gray-500">$18.00 USD</span>
            <span class="text-black">$16.00 USD</span>
          </div>
        </div>
      </div>

     
      <div class="group">
        <div onClick={()=>{
          const name = "Cloudly"
          const price1 = "$22.00 USD"
          const price2 = "$18.00 USD"
          setDetail(name)
          setPrice(price1)
          setMoney(price2)
          setImg("https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be3855014b40a6de0eddc1_image-1.webp")
         redirect(`/product/${name}`)

        }} class="relative overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be3855014b40a6de0eddc1_image-1.webp"
            alt="Cloudly"
            class="w-full h-[380px] object-cover transition duration-500 group-hover:scale-105 group-hover:blur-sm"
          />

          <button
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   bg-white w-14 h-14 rounded-full flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition duration-300 shadow-md"
          >
            <ArrowUpRight />
          </button>
        </div>

        <div class="mt-3">
          <h3 class="text-lg font-semibold text-black">Cloudly</h3>

          <div class="flex items-center gap-3 text-sm mt-1">
            <span class="line-through text-gray-500">$22.00 USD</span>
            <span class="text-black">$18.00 USD</span>
          </div>
        </div>
      </div>

    
      <div class="group">
        <div onClick={()=>{
          const name = "Cartora"
          const price1 = "$32.00 USD"
          const price2 = "$24.00 USD"
          setDetail(name)
          setPrice(price1)
          setMoney(price2)
          setImg("https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be384abdbcfa7c93f6150d_image-3.webp")
         redirect(`/product/${name}`)

        }} class="relative overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be384abdbcfa7c93f6150d_image-3.webp"
            alt="Cartora"
            class="w-full h-[380px] object-cover transition duration-500 group-hover:scale-105 group-hover:blur-sm"
          />

          <button
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   bg-white w-14 h-14 rounded-full flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition duration-300 shadow-md"
          >
             <ArrowUpRight />
          </button>
        </div>

        <div class="mt-3">
          <h3 class="text-lg font-semibold text-black">Cartora</h3>

          <div class="flex items-center gap-3 text-sm mt-1">
            <span class="line-through text-gray-500">$32.00 USD</span>
            <span class="text-black">$24.00 USD</span>
          </div>
        </div>
      </div>

   
      <div class="group">
        <div onClick={()=>{
          const name = "DesignNest"
          const price1 = "$24.00 USD"
          const price2 = "$20.00 USD"
          setDetail(name)
          setPrice(price1)
          setMoney(price2)
          setImg("https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be3837af10fca36edc781e_image.webp")
         redirect(`/product/${name}`)

        }}  class="relative overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67be3837af10fca36edc781e_image.webp"
            alt="DesignNest"
            class="w-full h-[380px] object-cover transition duration-500 group-hover:scale-105 group-hover:blur-sm"
          />

          <button
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   bg-white w-14 h-14 rounded-full flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition duration-300 shadow-md"
          >
             <ArrowUpRight />
          </button>
        </div>

        <div class="mt-3">
          <h3 class="text-lg font-semibold text-black">DesignNest</h3>

          <div class="flex items-center gap-3 text-sm mt-1">
            <span class="line-through text-gray-500">$24.00 USD</span>
            <span class="text-black">$20.00 USD</span>
          </div>
        </div>
      </div>

    </div>
  </section>
  )
}

export default Shop