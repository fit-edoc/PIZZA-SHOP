import { Github, Instagram, Linkedin, X, Youtube } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (

    <>







    <div className='min-h-[50vh]  w-screen gap-[30px] flex flex-col justify-end items-center mt-[30px] md:flex-row md:justify-around'>
            <div className='h-[200px] bg-amber-200 w-[300px] md:h-[40vh] md:w-[40vw]'><img src="/footer/left.webp" className='object-cover h-full w-full' alt="" /></div>
                       <div className='h-[200px] bg-amber-200 w-[300px] md:h-[40vh] md:w-[40vw] '><img src="/footer/right.webp" className='object-contain h-full w-full' alt="" /></div>

        </div>
    <div className='footer min-h-[60vh]  w-screen bg-neutral-800 flex'>
  <div className='h-[60vh] w-[70vw] flex flex-col'>
    <div className='h-[100px] flex items-end justify-center'>      <h1 className='text-3xl text-white underline' style={{fontFamily:"logo"}}>PIZZA MANIA</h1></div>
  <div className="h-[100px] flex flex-col items-center justify-center text-white text-xl"><h1 className='capitalize font-bold'>find our restaurant</h1> <h2>at delhi ,mumbai,pune</h2></div>
  <div className="h-[200px] flex flex-col items-center justify-center text-white">
    <h1>open hours</h1>
    <h2>monday -sunday</h2>
    <h3>11:AM - 11:PM</h3>
  </div>
      <div className="flex-1  text-[40px] text-white flex  gap-[10px] justify-center items-start ">
        <Github className='hover:opacity-90'/> <Linkedin/> <X/>
      </div>
  </div>
  <div className='flex-1  overflow-hidden'><img src="/footer/footer.png" className='object-cover h-full w-full' alt="" /></div>
    </div>
    </>
  )
}

export default Footer
