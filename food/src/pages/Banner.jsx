import React from "react";

import {Box, Hamburger, HandPlatter} from 'lucide-react'
const deliveydata = [
  {title:"fast delivey",tag:"within 30 minutes",icons:'/pack.png'},
  {title:"pickup delivery ",tag:"grab your food order",icons:'/shop.png'},
  {title:"absolute dining",tag:"best buffet restaurant",icons:'/done.png'}
]

const Banner = () => {
  return (
    <div className="min-h-screen w-screen">
      <img
        src="/ban.jpg"
        className="h-[250px] sm:h-[200px]   md:h-full object-cover object-center"
        alt=""
      />

      <div className="min-h-[40vh] w-screen flex flex-col bg-[#ffffff] md:flex-row">
        <div className="h-[40vh] w-full  flex justify-start ">
          <h1
            className="text-[40px]  text-start px-2 py-2.5 leading-[39px] md:leading-[100px] md:text-[4vw] md:max-w-[50vw]"
            style={{ fontFamily: "bold" }}
          >
            WE HAVE AMAZING PIZZA AND PASTA WITH DELECIOUS TASTE
          </h1>
        </div>
        <div 
        className="h-[40vh] w-full flex flex-col justify-center items-start  overflow-clip gap-2.5">

          <p className="px-2.5 text-start py-4 md:text-xl capitalize text-gray-400 ">
            we are largest fast food selling franchise with happy customer in
            around the world and dont worry if your city does not hold this
            franchise you can be the first who starts first so what you have to
            do just dial our number{" "}
            <span className="font-bold text-[20px] bg-yellow-200 text-black rounded-full px-1">
              +919999999999
            </span>{" "}
          </p>
          <button className="bg-black text-white px-2.5 py-2.5 ml-2 mb-1">
            About franchise
          </button>
         
        </div>

       
      </div>
       <div className="min-h-[40vh] w-screen flex flex-col mt-1.5 md:flex-row">
          {deliveydata.map(item=>(
            <>
            <div className="h-[150px] w-full  flex" key={item}>
              <div className="h-full w-[30%] flex items-center justify-center sm:justify-end md:justify-end p-2"><img src={item.icons} alt=""  className="" /></div>
              <div className="h-full w-[80%]  flex flex-col items-center justify-center " style={{fontFamily:"head"}}><h1 className="text-l capitalize ">{item.title}</h1>
              <h3 className="text-center text-nowrap">{item.tag}</h3></div>
            </div>
            </>
          ))}
{}
        </div>
    </div>
  );
};

export default Banner;
