import React from 'react'
import { NavLink } from 'react-router-dom'
const Navbar = () => {
  const linkClass = ({ isActive}) => 
  isActive 
  ?' bg-black text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2'
  : 'text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2';
  return (
    <>
 <nav className='bg-indigo-700 border-b border-indigo-500'>
  <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
    <div className='flax h-20 item-center justify-between'>
      <div className='flex flex-1 item-center justify-center md:items-stretch md:justify-start'>
         <NavLink className='flex flex-shrink-0 item-center mr-4' to='/'>
        {/* <img className='h-10 w-auto' src={logo} alt='React Jobs'/> */}
        
        <span  className='hidden md:block text-white text-2xl fount-bold ml-2'>
          React.js
        </span>
        </NavLink>
         <div className='md:ml-auto'>
          <div className='flex space-x-2'>
             {/*<NavLink 
            to='/'
             className={linkClass}>
              LOGIN
            </NavLink>*/}
            {/* <NavLink
            to='/jobs'
            className={linkClass}>
              Jobs
            </NavLink> */}
           
           <NavLink
             to='/dashbord'
            className={linkClass}>
             Dashbord
          
            </NavLink>
         

            <NavLink
            to='/Company-Data'
            className={linkClass}>
             Company 
            </NavLink>
            
           
           
            <NavLink 
            to='/add-com' >
            {/* className={linkClass}>
            Add Company */}
            </NavLink>

            <NavLink 
            to='/Product-Data'
            className={linkClass}>
              Product 
            </NavLink>

            <NavLink 
            to='/add-Update'
            className={linkClass}>
              Stock 
            </NavLink>
            
            <NavLink 
            to='/CustomerDetails-Data'
            className={linkClass}>
            Customer
            </NavLink>

            <NavLink 
            to='/SupplierDetails-Data'
            className={linkClass}>
             Supplier
            </NavLink>

            <NavLink 
            to='/add-Customer'
           >
            </NavLink>

            <NavLink 
            to='/add-Supplier'
              >
            </NavLink>
            
            {/* <NavLink 
            to='/add-Update'
          //   className={linkClass}>
          // Update Stock 
          >
            </NavLink> */}
            
             <NavLink 
            to='/add-Product'
              >
            </NavLink> 

            <NavLink
            to='/CustomerBillDetails-Data'
            className={linkClass}>
             Customer Data
            </NavLink>
            
            <NavLink
            to='/customer-Bill/:BillId'
           >
            </NavLink>
            <NavLink
             to='/logout'
            className={linkClass}>
             LogOut
          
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

export default Navbar