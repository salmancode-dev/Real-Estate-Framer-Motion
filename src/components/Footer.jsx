import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      
<footer class='bg-black py-12 px-4 sm:px-6 lg:px-8'>
    <div class='w-full max-w-7xl mx-auto'>

        <div class="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">

            <div class="w-full md:w-[45%] lg:w-[35%] flex flex-col items-center md:items-start text-center md:text-left">
                <img src={assets.logo_dark} alt="" />
                <div class='w-full max-w-52 h-px mt-8 bg-linear-to-r from-black via-white/25 to-black'></div>
                <p class='text-sm text-white/60 mt-6 max-w-sm leading-relaxed'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore dolorem obcaecati quaerat voluptatum ullam ipsum, voluptates, vitae ducimus quod, dolor laborum quo aliquam cum reiciendis.
                </p>
            </div>

            <div class="w-full md:w-[45%] lg:w-[15%] flex flex-col items-center md:items-start text-center md:text-left">
                <h3 class='text-sm text-white font-medium'>Company</h3>
                <div class="flex flex-col gap-2 mt-6">
                    <a href="#Header" class='text-sm text-white/60 hover:text-white transition-colors'>Home</a>
                    <a href="#About" class='text-sm text-white/60 hover:text-white transition-colors'>About Us</a>
                    <a href="#Contact" class='text-sm text-white/60 hover:text-white transition-colors'>Contac Us</a>
                </div>
            </div>

        

            <div class="w-full md:w-[45%] lg:w-[25%] flex flex-col items-center md:items-start text-center md:text-left">
                <h3 class='text-sm text-white font-medium'>Subscribe for our newletter</h3>
                <p className='text-gray-400 mb-4 max-w-80'>The latest news articles, and resources, sent to your inbox weekly</p>
                <div class="flex items-center border gap-2 border-white/20 h-13 max-w-80 w-full rounded-full overflow-hidden mt-4">
                    <input type="email" placeholder="Enter your email.." class="w-full h-full pl-6 outline-none text-sm bg-transparent text-white placeholder-white/60 placeholder:text-xs" required />
                    <button type="submit" class="bg-linear-to-b from-[#5623D8] to-[#7B53E2] active:scale-95 transition w-56 h-10 rounded-full text-sm text-white cursor-pointer mr-1.5">Subscribe</button>
                </div>
            </div>

        </div>

        <div class='w-full h-px mt-16 mb-4 bg-linear-to-r from-black via-white/25 to-black'></div>

        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
            <p class='text-xs text-white/60'>© 2026 LoveCode</p>
            <div class="flex items-center gap-6">
                <a href='#' class='text-xs text-white/60 hover:text-white transition-colors'>Terms & Conditions</a>
                <div class='w-px h-4 bg-white/20'></div>
                <a href='#' class='text-xs text-white/60 hover:text-white transition-colors'>Privacy Policy</a>
            </div>
        </div>
    </div>
</footer>
    </div>
  )
}

export default Footer
