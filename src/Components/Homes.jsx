import React from 'react'
import { useNavigate } from 'react-router-dom'

const Homes = ({setShow}) => {
  let redirect = useNavigate()
  return (
  <div className="absolute top-22 left-115 w-[580px] rounded-3xl border z-10 border-gray-200 bg-white p-4 shadow-2xl">

        <div  className="flex  gap-4">

          {/* Home Page 1 */}
          <div onClick={()=>{
          setShow(false)
            redirect("/")
        }} className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-gray-200">
            <img
              src="https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bdd8a642f0eb33b71db68b_53704d583f140dc332880ac2a5b446b0_Agency%20Website_Home%20V1%201.png"
              alt="home"
              className="h-[170px] w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="p-4 flex items-center justify-center">
              <h3 className="text-md font-semibold">Home 1</h3>
            </div>
          </div>

          {/* Home Page 2 */}
          <div onClick={()=>{ setShow(false)
                  redirect('/Home2')
          }} className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-gray-200">
            <img
              src="https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bdd8a642f0eb33b71db68a_079e0ac24b328a4676b3c392733cba90_Agency%20Website_Home%20V1%202.png"
              alt="home"
              className="h-[170px] w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="p-4 flex items-center justify-center">
              <h3 className="text-md font-semibold">Home 2</h3>
            </div>
          </div>

          {/* Home Page 3 */}
          <div onClick={()=>{ setShow(false)
                  redirect('/Home3')
          }}className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-gray-200">
            <img
              src="https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bdd8a642f0eb33b71db689_8de7108d5fa3ce57bab6c7dcbf68884b_Agency%20Website_Home%20V1%203.png"
              alt="home"
              className="h-[170px] w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="p-4 flex items-center justify-center">
              <h3 className="text-md font-semibold">Home 3</h3>
            </div>
          </div>

        </div>
      </div>
  )
}

export default Homes