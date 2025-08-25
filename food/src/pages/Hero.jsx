import React from 'react'
import {motion} from 'motion/react'

const foods = [
  {name:"pizza",img:"/pizza.svg"},
  {name:"burger",img:"/burger.svg"},
    {name:"chicken",img:"/chicken.svg"},
      {name:"salad",img:"/salad.svg"},
        {name:"fries",img:"/fries.svg"},
          {name:"drink",img:"/drink.svg"},
]

const Hero = () => {
  return (
    <div className='min-h-screen w-screen flex flex-col'>
      <div className='min-h-[100vh]  w-screen relative flex flex-col justify-start overflow-clip items-center bg-black mt-[100px] gap-[-2px] '>
        <h1 className='text-[80px] text-white mt-[40px] md:text-[7vw]' style={{fontFamily:"head"}}>INDIAN </h1>

        <h2  className='text-[#ff6cc7]  text-[30px] md:text-[3vw] ' style={{fontFamily:"caligraphy"}}>Original</h2>

        <motion.img src="/home.webp"  className='md:h-[100vh] mb-[50px] '  animate={{ rotate: 360 }}
            transition={{ duration: 40,repeat:Infinity }}alt="" />
    

<div className='half absolute h-[40vh] w-screen bg-white bottom-[20%]'>
 
</div>
<div className='min-h-[50vh] w-screen py-8   bg-white absolute bottom-[-5%] grid grid-cols-2  gap-3 md:py-9 md:grid-cols-3'>
    {foods.map(item=>(
      <div className='h-[60px] w-[60px]   mx-auto flex flex-col items-center justify-between md:w-[80px] md:h-[80px]'>
        <img src={item.img} className='h-full w-fit' alt="" />
        <h2 className='' style={{fontFamily:"head"}}>{item.name}</h2>

      </div>
    ))}
  </div>

<div className='absolute h-[300px] w-full flex items-center justify-center bottom-[20%]  md:bottom-[22%]'>
   
   <div className='h-[100px] w-[100px] md:w-[200px] md:h-[200px] bg-red-500 rounded-full border-[1px] border-white flex flex-col justify-center items-center '>
    <h1 className='text-white text-nowrap text-[10px] md:text-[18px]' style={{fontFamily:"head"}}>ORDER NOW</h1>
   </div>
</div>
      </div>
      
      

      <motion.div className='absolute w-full top-[30%] h-[200px] flex  items-center justify-between px-2.5' initial={{y:0}} animate={{y:40}} transition={{duration:5,repeat:Infinity,repeatType:"reverse"}}>
        <img src="/burger.png" className='h-[90px] md:h-[300px]' alt="" />
        <img src="/donut.png" className='h-[90px] md:h-[300px]' alt="" />
      </motion.div>
    </div>
  )
}

export default Hero
