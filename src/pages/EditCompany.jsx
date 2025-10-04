import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { Link } from 'react-router-dom';


const EditCompany = ({CompanyUpdate}) => {
    const [company, setCompany] = useState();

  const [CompanyName, setCompanyName] = useState('');
    const [Address, setAddress] = useState('');
    const [Description, setDescription] = useState('');
    const [ContactPerson, setContactPerson] = useState('');
    const [MobileNo, setMobileNo] = useState('');
   // const [id, setId] = useState();
    const navigate =useNavigate();
    const {companyId}  = useParams();

    const submitForm = (e) =>{
        e.preventDefault();

        const Company = {
          companyId,
         CompanyName,
         Address,
         ContactPerson,
         MobileNo,
          Description
        }

        CompanyUpdate(Company);

        toast.success('Record Update Successfully');

        return navigate('/Company-Data');
      }
      useEffect( () => {
        const fetchCompany = async () =>{
            try
            {
                const URL="/api/company/"+companyId;
                const res = await fetch(URL);
                const data = await res.json();
                setCompany(data);
                setCompanyName(data.CompanyName)
                setAddress(data.Address)
                setContactPerson(data.ContactPerson )
                setMobileNo(data.MobileNo)
                setDescription(data.Description)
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
        fetchCompany();
    
       },[]);
        
  return (
    <>
     <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/Company-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Go Back
             </Link>
         </div>
       </section>

       <section className='bg-indigo-50'>
        <div className='container m-auto max-w-2xl py-24'>
            <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0'>
              <form  onSubmit={submitForm}>
                <h2 className='text-3xl text-center font-semibold mb-6'>COMPANY</h2>
             
               <div className='mb-4'>
                  <label className="block text-gray-700 font-bold mb-2"
                  >Company Name</label>
                  <div>
                  <input
                     type='text'
                     id='name'
                     name='name'
                     className='border rounded w-full py-2 px-3 mb-2'
                     placeholder='Company Name'
                     required  
                     value={CompanyName}
                     onChange={(e) => setCompanyName(e.target.value)}
                  />
                  </div>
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
                  <label htmlFor="contact_email"  className="block text-gray-700 font-bold mb-2"
                  > Contact Person</label>
                  <input 
                  type='text'
                  id='contact_person'
                  name='contact_person'
                  className='border rounded w-full py-2 px-3'
                  placeholder=' Contact Person'
                  required
                  value={ContactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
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
                   placeholder='Optional Mobile No'
                   value={MobileNo}
                   onChange={(e) => setMobileNo(e.target.value)}
                 />
               </div>
               <div className='mb-4'>
                  <label className="block text-gray-700 font-bold mb-2"
                  >Description</label>
                  <input
                     type='text'
                     id='description'
                     name='description'
                     className='border rounded w-full py-2 px-3 mb-2'
                     placeholder='Description'
                     required  
                     value={Description}
                     onChange={(e) => setDescription(e.target.value)}
                  />
              </div>
               <div>
                   <button 
                     className='bg-indigo-500 hover-indigo-600 text-while font-bold py-2 px-4 rounded-lg w-full
                                 focus:outline-none focus:shadow-outline '
                                 type='submit' style={{ width: '100px', marginLeft: '200px', marginTop:'20px' }}
                   >UPDATE</button>


                   
               </div>

             
                </form>
                </div>
                </div>
            </section>

     </>
  )
}

export default EditCompany