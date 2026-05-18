import { ArrowRight, Play, X } from 'lucide-react'
import React, { useState } from 'react'
import { FaInstagram } from 'react-icons/fa6';
import Subscribe from '../Components/Subscribe';

const About = () => {
  const teamMembers = [
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9d7_Image.webp",
    name: "Esther Howard",
    role: "Team Member Role",
  },
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9d5_Image-1.webp",
    name: "Kathryn Murphy",
    role: "Co-Founder & CTO",
  },
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9dd_Image-2.webp",
    name: "Cody Fisher",
    role: "Web Designer",
  },
    {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9d8_Image-3.webp",
    name: "Robert Fox",
    role: "President of Sales",
  },
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9d6_Image-4.webp",
    name: "Kathryn Murphy",
    role: "Web Developer",
  },
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9d3_Image-10.webp",
    name: "Kathryn Murphy",
    role: "Co-Founder & CTO",
  },
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9db_Image-11.webp",
    name: "Cody Fisher",
    role: "Web Designer",
  },
  {
    img: "https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be0951b7ad67a3b531a9d9_Image-12.webp",
    name: "Robert Fox",
    role: "President of Sales",
  },
];

const[video, setVideo] = useState(false)
  return (
    <div className='flex flex-col items-center justify-start py-20 gap-4 w-full min-h-screen px-40 '>

    {
  video ? (

    <div className='fixed inset-0 bg-black/90 z-50 flex items-center justify-center'>

      <div className='relative w-[70%] h-[75%]'>

        <X
          onClick={() => setVideo(false)}
          size={30}
          className='absolute -top-10 right-0 text-white cursor-pointer'
        />

        <iframe
          className='w-full h-full rounded-2xl'
          src="https://www.youtube.com/embed/pLgPFfFdpDs"
          allowFullScreen
        ></iframe>

      </div>

    </div>

  ) : null
}

      <h1 className="max-w-[850px] text-[6em] text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-7xl">Get to know about us & why we write for you?</h1>
     



<div className="w-full mt-15 bg-[#f5f5f5]  ">
  <div className="relative overflow-hidden rounded-[35px]">

    <img
      src="https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be056c162364452d2af149_b228212f9b02b8df1fff60021a2f4f1e_image-p-1600.webp"
      alt=""
      className="w-full h-[83vh] object-cover"
    />


    <div className="absolute inset-0 flex items-center justify-center">

      <div className="relative flex items-center justify-center">

        <div className="h-25 w-25 rounded-full bg-white/30 backdrop-blur-sm"></div>

        <button className="absolute flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg hover:scale-105 transition duration-300">

          <Play onClick={()=> setVideo(true)} size={25} fill="black" className="ml-1" />

        </button>

      </div>

    </div>

  </div>
</div>

<h1 className="text-center mt-15 text-6xl text-black font-medium font-[one] tracking-tight">Our Approach</h1>
<p  className="text-center mt-7 text-neutral-800 w-[80%] text-4xl font-[one] text-black   ">We approach creative work with a blend of innovation, collaboration, and meticulous attention to detail. We believe in the power of storytelling and strive to understand each client's unique vision and goals. Our process involves close collaboration with clients, ensuring that every project is tailored to their specific needs.</p>

<div className='flex h-[55%] items-center mt-25 justify-start gap-8  w-full'>
  <img className='h-full w-[46%] object-cover rounded-3xl' src="https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be08461218f3d92d303611_image%2056.webp" alt="" />
  <div className='h-full flex flex-col items-start justify-center ml-15 gap-4'>
    <h1 className='text-5xl font-medium font-[one] text-neutral-700'>Our Mission</h1>
    <p className='text-[17px] text-neutral-900 tracking-tight w-[70%]'>First the follow encourage in commas, got delicacy implemented note our wasn't go went concept. Peacefully, flatter friends links suspicion.
</p>
<p className='text-[17px] text-neutral-900 tracking-tight w-[71%]'>Has if of make called did managers rewritten him, they the made story immune theory is reported and beginning for build been did the I but the all in head. The template offered a modern and clean design that perfectly complemented the content I create.</p>
<button className='flex items-center justify-center gap-1 px-4 rounded-xl py-3 text-white bg-black font-medium hover:bg-800 '>Contact <ArrowRight size={20}/></button>
  </div>
</div>


<div className='flex h-[55%] items-center mr-25 justify-start gap-8 mt-26 w-full'>
       <div className='h-full flex flex-col items-start justify-center ml-15 gap-4'>
    <h1 className='text-5xl font-medium font-[one] text-neutral-700'>Our Vision</h1>
    <p className='text-[17px] text-neutral-900 tracking-tight w-[70%]'>First the follow encourage in commas, got delicacy implemented note our wasn't go went concept. Peacefully, flatter friends links suspicion.
</p>
<p className='text-[17px] text-neutral-900 tracking-tight w-[71%]'>Has if of make called did managers rewritten him, they the made story immune theory is reported and beginning for build been did the I but the all in head. The template offered a modern and clean design that perfectly complemented the content I create.</p>
<button className='flex items-center justify-center gap-1 px-4 rounded-xl py-3 text-white bg-black font-medium hover:bg-800 '>Contact <ArrowRight size={20}/></button>
  </div>
   <img className='h-full w-[46%] object-cover rounded-3xl' src="https://cdn.prod.website-files.com/67b77fdb1c82093b528cb1ac/67be08461218f3d92d303611_image%2056.webp" alt="" />
</div>

<h1 className="text-center mt-35 text-6xl text-black font-medium font-[one] tracking-tight">Our Creative Team</h1>


<div className="grid grid-cols-4 gap-y-16 gap-x-7 px-8  py-16">
  {teamMembers.map((member, index) => (
    <div
      key={index}
      className="flex flex-col items-center text-center"
    >
      <img
        src={member.img}
        alt={member.name}
        className="h-[270px] w-[270px] rounded-full object-cover"
      />

      <h2 className="mt-5 text-[28px] font-medium text-neutral-900 tracking-tight">
        {member.name}
      </h2>

      <p className="text-[15px] font-medium text-gray-600">
        {member.role}
      </p>
    </div>
  ))}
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

export default About