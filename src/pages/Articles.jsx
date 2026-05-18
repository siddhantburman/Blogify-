import { ArrowRight } from 'lucide-react'
import React from 'react'
import { FaInstagram } from 'react-icons/fa6'
import { useNavigate, useOutletContext, useParams } from 'react-router-dom'
import Subscribe from '../Components/Subscribe'

const Articles = () => {
  let redirect = useNavigate()
  const{setDesc} = useOutletContext()
  const { title } = useParams()
  return (
    <div className='flex flex-col items-center justify-center gap-1  min-h-screen w-full bg-white px-40 py-16 lg:px-28'>
      <div className="flex justify-center">
        <h1 className="max-w-[500px] text-[6em] text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-7xl">
          All articles
        </h1>
      </div>
      <div className="mt-20 flex items-center justify-between w-full px-10">
        <h1 className="text-[5em]  text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-6xl">Business</h1>
        <button onClick={()=> redirect("/Articles")} className="flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300" >View All <ArrowRight size={15} /></button>
      </div>
      <div className="mt-10 px-10 w-full flex gap-5">





        <div onClick={() => {
          const title = "   Top 10 Rendering Software for Stunning Visuals"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d29ae2c71151cda0c43f_Frame%201321316746-9.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Business
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
            Yoga for Beginners: For Strength and Flexibility
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>



        <div onClick={() => {
          const title = "   Budget Travel: Exploring the World Affordably"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d2c0e04b4949973e673a_Frame%201321316746.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Business
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
             Improving Sleep Hygiene for Better Rest
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div onClick={() => {
          const title = "   Why you should outsource design: overcoming limitations to maximize business success"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[50%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d494f134467c14836888_Frame%201321316744-5-p-800.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Business
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 25, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              User testing for improving product development: why and how to conduct it
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

      </div>




      <div className="mt-20 flex items-center justify-between w-full px-10">
        <h1 className="text-[5em]  text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-6xl">Technology</h1>
        <button onClick={()=> redirect("/Articles")} className="flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300" >View All <ArrowRight size={15} /></button>
      </div>



      <div className="mt-10 px-10 w-full flex gap-5">


        <div onClick={() => {
          const title = "   Top 10 Rendering Software for Stunning Visuals"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bd7348e845026c36b279ee_Frame%201321316746-10.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Technology
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Top 10 Rendering Software for Stunning Visuals
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div onClick={() => {
          const title = "   Why you should outsource design: overcoming limitations to maximize business success"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[50%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bd733182cb179aa260c21a_Frame%201321316744-4-p-800.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Technology
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 25, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Why you should outsource design: overcoming limitations to maximize business success
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div onClick={() => {
          const title = "   Budget Travel: Exploring the World Affordably"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bd73553191687ccf533cdc_Frame%201321316746-11.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Technology</span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Budget Travel: Exploring the World Affordably
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

      </div>



        <div className="mt-20 flex items-center justify-between w-full px-10">
        <h1 className="text-[5em]  text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-6xl">Automotive</h1>
        <button onClick={()=> redirect("/Articles")} className="flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300" >View All <ArrowRight size={15} /></button>
      </div>
      <div className="mt-10 px-10 w-full flex gap-5">





        <div onClick={() => {
          const title = "   Top 10 Rendering Software for Stunning Visuals"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d29ae2c71151cda0c43f_Frame%201321316746-9.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
             Automotive
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Top 10 Rendering Software for Stunning Visuals
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>



        <div onClick={() => {
          const title = "   Budget Travel: Exploring the World Affordably"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d2c0e04b4949973e673a_Frame%201321316746.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
             Automotive
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Budget Travel: Exploring the World Affordably
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div onClick={() => {
          const title = "   Why you should outsource design: overcoming limitations to maximize business success"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[50%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d494f134467c14836888_Frame%201321316744-5-p-800.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Automotive
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 25, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              User testing for improving product development: why and how to conduct it
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

      </div>
   



      
      <div className="mt-20 flex items-center justify-between w-full px-10">
        <h1 className="text-[5em]  text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-6xl">Science</h1>
        <button onClick={()=> redirect("/Articles")} className="flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300" >View All <ArrowRight size={15} /></button>
      </div>



      <div className="mt-10 px-10 w-full flex gap-5">
       

        <div onClick={() => {
          const title = "   Why you should outsource design: overcoming limitations to maximize business success"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[50%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d2201efaeb6566ed206e_Frame%201321316744-2-p-800.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
             Science
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 25, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Why you should outsource design: overcoming limitations to maximize business success
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div onClick={() => {
          const title = "   Top 10 Rendering Software for Stunning Visuals"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d23d2ba680ce42ec9dfa_Frame%201321316746-3.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
            Science
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Top 10 Rendering Software for Stunning Visuals
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

       

        <div onClick={() => {
          const title = "   Budget Travel: Exploring the World Affordably"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d25b6f1f6a376cf94e1d_Frame%201321316746-8.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Science</span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Budget Travel: Exploring the World Affordably
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

      </div>
       


         <div className="mt-20 flex items-center justify-between w-full px-10">
        <h1 className="text-[5em]  text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-6xl">Work Life</h1>
        <button onClick={()=> redirect("/Articles")} className="flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300" >View All <ArrowRight size={15} /></button>
      </div>



      <div className="mt-10 px-10 w-full flex gap-5">
       

        <div onClick={() => {
          const title = "   Why you should outsource design: overcoming limitations to maximize business success"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[50%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d494f134467c14836888_Frame%201321316744-5-p-800.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
           Work Life
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 25, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Why you should outsource design: overcoming limitations to maximize business success
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div onClick={() => {
          const title = "   Top 10 Rendering Software for Stunning Visuals"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8c06cf5896f536c9c4446_Frame%201321316746-4.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
           Work Life
            </span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Top 10 Rendering Software for Stunning Visuals
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

       

        <div onClick={() => {
          const title = "   Budget Travel: Exploring the World Affordably"
          setDesc(title)
          redirect(`/${title}`)
        }} className="w-[30%]">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67b8d53f91ba41089450f048_Frame%201321316746-5.webp"
              alt="news"
              className="h-[320px] w-full object-cover hover:scale-105 duration-500"
            />

            <span className="absolute left-5 top-5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium">
              Work Life</span>


          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-500 font-medium">
              February 26, 2025 • 10 min read
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Budget Travel: Exploring the World Affordably
            </h2>

            <button className="mt-6 flex items-center gap-2 rounded-[9px] border border-gray-300 bg-white px-3 py-2 text-md font-medium hover:bg-black hover:text-white duration-300">
              Read more
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

      </div>


       <Subscribe />

            <div className="mt-4  grid grid-cols-7 gap-6">
                {[
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd85097cacd32a8ea14bbb_Frame%201321316746.webp",
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd8910453581c8c8feda84_Frame%201321316780.webp",
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd89101aab8d2f4411e094_Frame%201321316781.webp",
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd89114867c89c4ba5c927_Frame%201321316782.webp",
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd891059856c6d34ce1075_Frame%201321316783.webp",
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd891020224e4439ed7b00_Frame%201321316784.webp",
                    "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67bd891075c47ce03cc3d764_Frame%201321316785.webp"

                ].map((item, index) => (
                    <div
                        key={index}
                        className="group relative  flex h-[160px] w-[153px] cursor-pointer items-center justify-center overflow-hidden rounded-xl  "
                    >


                        <img
                            src={item}
                            alt=""
                            className="absolute  h-full w-full object-cover "
                        />


                        <div className="absolute inset-0 bg-black/30 opacity-0 transition duration-500 group-hover:opacity-100"></div>


                        <h2 className="relative z-10 opacity-0  text-white transition duration-500 group-hover:opacity-100">
                            <FaInstagram size={37} />
                        </h2>
                    </div>
                ))}
            </div>


    </div>
  )
}

export default Articles