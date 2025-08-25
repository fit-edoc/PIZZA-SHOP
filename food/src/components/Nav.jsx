import React, { useState } from "react";

import {motion,AnimatePresence} from 'motion/react'
const Nav = () => {

  const menuVariants = {
  closed: {
    height: "0px",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
      opacity:[1,0.5,0]
    }
  },
  open: {
    height: "60vh",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
      opacity:1
    }
  }
};
  const [isclick, setIsclick] = useState(false);
  return (
    <div className="h-[100px] w-screen relative bg-[#000000] flex items-center z-20 text-lg">
      <div className="h-full w-[20%]  flex items-center font-logo justify-end" >

        <h1 className="text-[25px] md:text-[2.5vw] text-white md:text-nowrap  line-clamp-2 ml-4"  style={{fontFamily:"logo"}}>Pizza Mania</h1>
      </div>
      <div className="h-full w-[80%] hidden lg:flex justify-center items-center font-head text-white gap-[20px]">
        <a href="">Home</a>
        <a href="">About</a>
        <a href="">Menu</a>
        <a href="">Chief</a>
        <a href="">Franchise</a>
      </div>
      <div className="h-full  w-[80%] lg:w-[20%] flex fel-shrink-0 items-center justify-end px-3 gap-2">
        <button className="bg-black/20 px-3 py-2 rounded-3xl text-[15px] text-white capitalize border-[1px] border-white ">
          online order{" "}
        </button>
        {isclick ? (
          <button
            className="flex md:hidden flex-col"
            onClick={() => setIsclick(false)}
          >
           <div class="relative w-5 h-5 rotate-45">
    <div class="absolute w-full h-0.5 bg-white top-1/2 transform  -translate-y-1/2"></div>
    <div class="absolute h-full w-0.5 bg-white left-1/2 transform -translate-x-1/2"></div>
</div>

          </button>
        ) : (
          <button
            className="flex md:hidden flex-col gap-1"
            onClick={() => setIsclick(true)}
          >
            <div className="h-[2px] w-[10px] bg-white border-b-2 border-white"></div>
            <div className="h-[2px] w-[15px] bg-white border-b-2 border-white"></div>
            <div className="h-[2px] w-[10px] bg-white border-b-2 border-white"></div>
          </button>
        )}
      </div>
<AnimatePresence>
      {isclick && (

    <motion.div className='w-[90%] left-[5%] absolute flex top-[100px] flex-col justify-start items-center gap-[20px] py-2  font-bold bg-white z-50  md:hidden'   variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed">
 <a href="">Home</a><a href="">About</a><a href="">Menu</a>
            <a href="">Chief</a><a href="">Franchise</a>
    </motion.div>
   )} </AnimatePresence>

    </div>
  );
};

export default Nav;
