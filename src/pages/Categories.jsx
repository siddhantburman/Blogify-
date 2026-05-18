import React from "react";

const Categories = () => {

  return (
    <div className="bg-white min-h-screen py-10 px-40 md:px-10">
      <div className="max-w-7xl mx-auto mb-16">
        <h1 className="text-5xl md:text-7xl font-bold text-center text-black tracking-tight">
          All categories
        </h1>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {categoryData.map((item, index) => (
          <div
            key={index}
            className="group relative overflow-hidden aspect-square rounded-3xl bg-[#F5F5F5] cursor-pointer transition-all duration-500 ease-in-out"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-in-out scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100"
              style={{ backgroundImage: `url(${item.img})` }}
            />

            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute inset-0 flex items-center justify-center p-4">
              <span className="text-[15px] font-semibold text-gray-800 transition-all duration-500 group-hover:text-white group-hover:scale-110">
                {item.title}
              </span>
            </div>
          </div>
        ))}
      </div>
     
 
      
    </div>
  );
};

export default Categories;
