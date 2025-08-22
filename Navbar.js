"use client";
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation';


const Navbar = () => {
   const pathname = usePathname()
   const showNavbar =["/","generate"].includes(pathname);

  return ( showNavbar && <nav className='bg-white w-[80vw] flex justify-between fixed top-10 right-[10vw] rounded-full  p-7'>
      <div className="logo flex gap-20 items-center">
        <Link href={"/"}>
        {/* Logo */}
        <div className="flex items-center space-x-2 -ml-2">
          <svg
            className="h-8 w-auto"
            viewBox="0 0 1176 238"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Use your actual <path> inside this SVG */}
            <path
              fill="black"
              d="M0 25.5336... (truncated for brevity)"
            />
          </svg>
          <span className="font-bold text-xl">Linktree🌿</span>
        </div>
 </Link>
        {/* Center Menu */}
        <ul className='flex gap-10'>
          

         <Link href="/"><li>Templates </li></Link>
         <Link href="/"><li>Marketplace</li></Link>
        <Link href="/"><li>Discover</li></Link>
        <Link href="/"><li>Pricing</li></Link>
        <Link href="/"><li>Learn</li></Link>
        </ul>

        {/* Right Buttons */}
        <div className="flex items-center space-x-3">
          <button className="px-4 py-1 rounded-md border text-sm text-gray-700 hover:bg-gray-100">
            Log in
          </button>
          <button className="px-4 py-1 rounded-md bg-black text-white text-sm hover:bg-gray-800">
            Sign up free
          </button>

        </div>
      </div>
    </nav>
  )
}

export default Navbar;
