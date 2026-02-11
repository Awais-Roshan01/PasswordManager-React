import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
        <div className="mycontainer flex justify-between items-center px-4 py-5 h-10">
        <div className='logo font-bold text-white text-2xl'>
            <span className='text-green-700'>&lt;</span>
            Pass
            <span className='text-green-700'>OP/&gt;</span>
            </div>
      {/* <ul>
        <li className='flex gap-5'>
            <a className='hover:font-bold' href="/">Home</a>
            <a className='hover:font-bold' href="#">About</a>
            <a className='hover:font-bold' href="#">Contact</a>
            <a className='hover:font-bold' href="#">Project</a> 

        </li>
      </ul> */}

      <a 
          href="https://github.com/Awais-Roshan01" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <button className='bg-green-800 my-5 rounded-full flex items-center ring-white ring-1'>
            <img className='invert px-1 py-1 w-8' src="/icons/github.svg" alt="githublogo" />
            <span className='font-bold px-1 py-1'>GitHub</span>
          </button>
        </a>
      </div>
    </nav>
  )
}

export default Navbar
