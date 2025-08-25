import React from 'react'


import {motion} from 'motion/react'
const Starter = () => {


const pizzas = [

    {name:"pepporan pizza",img:"/pizzas/1.png"},
    {name:"margherita pizza",img:"/pizzas/2.png"},
    {name:"margherita sushi pizza",img:"/pizzas/3.png"},
    {name:"margherita cuisine pizza",img:"/pizzas/4.png"}
]

  return (
    <>
    
    <div className='min-h-screen w-screen bg-[#f0eeea]'>
      <div className='h-[50px] w-full flex items-end justify-center '> <h1 className='capitalize text-[30px] md:text-[5vw]'>our popular pizzas </h1></div>
     
<div className='min-h-[40vh] w-screen  mt-[100px]  flex flex-col items-center  justify-center gap-8 md:flex-row md:px-3.5'>
 {pizzas.map(item=>(
   <div className='card h-[70vh] relative w-[90%] bg-neutral-900 mx-auto rounded-md  flex flex-col items-center justify-center gap-[20px] text-white'>
    <div className='bg-black  absolute h-full w-full rounded-md'> <img src="/wrap.png" className='h-full w-full object-cover' alt="" /></div>
    <motion.img src={item.img} className='h-[200px] mx-auto' whileInView={{rotate:30}} transition={{ease:"linear",duration:3}}  alt="" />
    <h1 className='text-[20px] rounded-sm px-2 bg-amber-50 text-black z-10'>⭐⭐⭐⭐⭐ | <span className=''>5.0</span></h1>
    <h2 className='text-[20px] font-mono text-center  z-10'>{item.name}</h2>
   </div>
   
 ))}
  

</div>
  
    </div>
    </>
  )
}

export default Starter
