// import React from "react";

// const Categories = () => {

//   return (
//     <div className="bg-white min-h-screen py-10 px-40 md:px-10">
//       <div className="max-w-7xl mx-auto mb-16">
//         <h1 className="text-5xl md:text-7xl font-bold text-center text-black tracking-tight">
//           All categories
//         </h1>
//       </div>

//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
//         {categoryData.map((item, index) => (
//           <div
//             key={index}
//             className="group relative overflow-hidden aspect-square rounded-3xl bg-[#F5F5F5] cursor-pointer transition-all duration-500 ease-in-out"
//           >
//             <div
//               className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-in-out scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100"
//               style={{ backgroundImage: `url(${item.img})` }}
//             />

//             <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//             <div className="absolute inset-0 flex items-center justify-center p-4">
//               <span className="text-[15px] font-semibold text-gray-800 transition-all duration-500 group-hover:text-white group-hover:scale-110">
//                 {item.title}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
     
 
      
//     </div>
//   );
// };
import React from 'react'
import Subscribe from '../Components/Subscribe';
import { FaInstagram } from 'react-icons/fa6';

const Categories = () => {
  const categories = [
    {
      title: "Business",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf72c7e11f63eedd51c14_Frame%201321316757.webp",
    },
    {
      title: "Technology",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf73b184b9d78e08fa67c_Frame%201321316763.webp",
    },
    {
      title: "Automotive",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf746017ec217941ae76a_Frame%201321316764.webp",
    },
    {
      title: "Science",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf758eb3c433b67b6451a_Frame%201321316765.webp",
    },
    {
      title: "Work Life",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf76a22cb8522895a957e_Frame%201321316766.webp",
    },
    {
      title: "Social Issues",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf78367bd187147a18261_Frame%201321316767.webp",
    },
    {
      title: "Travel & Culture",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf78f3999ae9e22c1f9c9_Frame%201321316768.webp",
    },
    {
      title: "Entertainment",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf79e68035fbe5a70cf79_Frame%201321316769.webp",
    },
    {
      title: "Gaming",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf7aa33dfcef0775abf89_Frame%201321316770.webp",
    },
    {
      title: "Lifestyle",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf7b25f6695c8ff177ee7_Frame%201321316771.webp",
    },
    {
      title: "Hobbies",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf7b9dbd4d989fea512d3_Frame%201321316772.webp",
    },
    {
      title: "Others",
      image:
        "https://cdn.prod.website-files.com/67b8bc4997c0fc01bf688eff/67bdf7c3265b28959469ce52_Frame%201321316773.webp",
    },
  ];
  return (
    <div  className="flex flex-col items-center justify-center gap-1  min-h-screen w-full bg-white px-40 py-16 lg:px-28">
         <div className="flex justify-center">
        <h1 className="max-w-[500px] text-[6em] text-center font-[one] font-bold leading-[1] tracking-tight text-black md:text-7xl">
          All categories
        </h1>      
      </div>
      
      <div className="mt-12 grid grid-cols-6 gap-6">
        {categories.map((item, index) => (
          <div
            key={index}
            className="group relative  flex h-[190px] w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-[#f3f0f0c3]"
          >


            <img
              src={item.image}
              alt={item.title}
              className="absolute  h-full w-full object-cover scale-120 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
            />


            <div className="absolute inset-0 bg-black/30 opacity-0 transition duration-500 group-hover:opacity-100"></div>


            <h2 className="relative z-10 text-[15px] font-medium text-black transition duration-500 group-hover:text-white">
              {item.title}
            </h2>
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

export default Categories;
