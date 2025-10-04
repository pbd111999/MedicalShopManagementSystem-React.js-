import React from 'react'
import { NavLink } from 'react-router-dom'
const NavbarHome = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? ' bg-black text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2'
      : 'text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2';
  return (
    <>
      <nav className='bg-indigo-700 border-b border-indigo-500'>
        <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
          <div className='flax h-20 item-center justify-between'>
            <div className='flex flex-1 item-center justify-center md:items-stretch md:justify-start'>
              <NavLink className='flex flex-shrink-0 item-center mr-4' to='/'>
                <span className='hidden md:block text-white text-2xl fount-bold ml-2'>
                  React.js
                </span>
              </NavLink>
              <div className='md:ml-auto'>
                <div className='flex space-x-2'>
                  <NavLink
                    to='/'
                    className={linkClass}>
                    LOGIN
                  </NavLink>
                </div>
              </div>
            </div>

          </div>

        </div>

      </nav>

    </>
  )
}

export default NavbarHome