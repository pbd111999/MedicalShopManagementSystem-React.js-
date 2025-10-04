import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { Link } from 'react-router-dom';


const EditCustomer = ({CustomerUpdate}) => {
 const [customer,setCustomer] = useState('');
 //const [id, setId] = useState('');

  const [CustomerName, setCustomerName] = useState('');
  const [Address, setAddress] = useState('');
  const [Email, setEmail] = useState('');
  const [MobileNo, setMobileNo] = useState('');

  const {customerId}  = useParams();
  const navigate = useNavigate();

  const submitForm =(e) =>{
    e.preventDefault();
    const Customer ={
      customerId,
      CustomerName,
      Address,
      Email,
      MobileNo
    }
    CustomerUpdate(Customer);

    toast.success('Record Update Successfully');

    return navigate('/CustomerDetails-Data')
  }
  useEffect( () => {
    const fetchCustomer = async () =>{
        try
        {
            const URL="/api/customerdetails/"+customerId;
            const res = await fetch(URL);
            const data = await res.json();
            setCustomer(data);
            setCustomerName(data.CustomerName)
            setAddress(data.Address)
            setMobileNo(data.MobileNo)
            setEmail(data.Email)
            //setId(data.id);
        }
        catch (error)
        {
            console.log('Error fetching data',error);
        }
        finally 
        {
            setLoading(false);
        }
    }
    fetchCustomer();

   },[]);
    
  return (
    <>
     <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/CustomerDetails-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Go Back
             </Link>
         </div>
       </section>

       <section className='bg-indigo-50'>
        <div className='container m-auto max-w-2xl py-24'>
            <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0'>
              <form onSubmit={submitForm}>
                <h2 className='text-3xl text-center font-semibold mb-6'>CUSTOMER DETAILS</h2>
               
               <div className='mb-4'>
                  <label className="block text-gray-700 font-bold mb-2"
                  >Customer Name</label>
                  <input
                     type='text'
                     id='name'
                     name='name'
                     className='border rounded w-full py-2 px-3 mb-2'
                     placeholder='Customer Name'
                     required  
                      value={CustomerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                  />
              </div>
           
      
     
               <div className='mb-4'>
                   <label htmlFor="Company" className="block text-gray-700 font-bold mb-2" 
                   >Address</label>
                   <input 
                      type='text'
                      id='company'
                      name='company'
                      className='border rounded w-full py-2 px-3'
                      placeholder='Address'
                       value={Address}
                       onChange={(e) => setAddress(e.target.value)}
                   />
               </div>
            
             <div className='mb-4'>
                  <label htmlFor="contact_email" className="block text-gray-700 font-bold mb-2"
                  > Email ID</label>
                  <input 
                  type='Email'
                  id='contact_email'
                  name='contact_email'
                  className='border rounded w-full py-2 px-3'
                  placeholder='Email ID For Customer'
                  required
                   value={Email}
                   onChange={(e) => setEmail(e.target.value)}
                  />
              </div>
              <div className='mb-4'>
                 <label htmlFor="contact_phone" className="block text-gray-700 font-bold mb-2"
                 >Mobile No</label>
                 <input 
                   type='tel'
                   id='contact_phone'
                   name='contact_phone'
                   className='border rounded w-full py-2 px-3'
                   placeholder='Optional Mobile No for Customer'
                    value={MobileNo}
                    onChange={(e) => setMobileNo(e.target.value)}
                 />
               </div>
               <div>
               <button 
                     className='bg-indigo-500 hover-indigo-600 text-while font-bold py-2 px-4 rounded-lg w-full
                                 focus:outline-none focus:shadow-outline '
                                 type='submit' style={{ width: '200px', marginLeft: '200px', marginTop:'20px' }}
                   >UPDATE</button>
                   


                   
               </div>

             
                </form>
                </div>
                </div>
            </section>

     </>
  )
}

export default EditCustomer