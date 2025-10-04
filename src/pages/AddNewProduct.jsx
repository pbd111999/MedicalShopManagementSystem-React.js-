import React from 'react'
// import Date from '../components/Date'
import { useState ,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { Link } from 'react-router-dom';

// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

import DateTimePicker from 'react-datetime-picker';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const AddNewProduct = ({ProductSave}) => {

  //const [value, onChange] = useState(new Date());
  const [date, setDate] = useState(new Date());
  const [ProductName, setProductName] = useState('');
    const [ProductDetail, setProductDetail] = useState('');
    const [Location, setLocation] = useState('');
    const [ExpireDate, setExpireDate] = useState('');
    const [CompanyName, setCompanyName] = useState('');
    const [Company, setCompany] = useState([]);
    const [ProductPrice, setProductPrice] = useState('');
    const [Quantity, setQuantity] = useState('');
    const navigate =useNavigate();

    const submitForm = (e) =>{
        e.preventDefault();

     

        const newProduct = { 
          ProductName,
          ProductDetail,
          Location,
          ExpireDate,
          CompanyName,
          ProductPrice,
          Quantity
        }

        ProductSave(newProduct);

        toast.success('Record Save Successfully');

        return navigate('/Product-Data');
      }
      const formatDateFn = (date) => {
        const selectedDate = new Date(date)
        return selectedDate.getDate() + "/"+ parseInt(selectedDate.getMonth()+1) +"/"+ selectedDate.getFullYear();
      } 
      useEffect( () => {
        const getCompany = async () =>{
            const URL= "/api/company";
            const res = await fetch(URL);
            const data = await res.json();
            console.log(data) 
           //setCustomerName(data) 
              let Companys = []
               data.forEach(row=>{
                Companys.push({"id":row.id,"CompanyName":row.CompanyName})
            },[]);
             console.log(Companys)
             setCompany(Companys);

            }   
            
            getCompany();     
          },[]);
          const  onCompanyChange=(e)=>{
            setCompanyName(e.target.value);
         }
      // const MyDatePicker = () => {
      //   const [ExpireDate, setExpireDate] = useState('');
      // }
  return (
    <>
      <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/Product-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Go Back
             </Link>
         </div>
       </section>

    <section className='bg-indigo-50'>
     <div className='container m-auto max-w-2xl py-24'>
         <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0'>
           <form onSubmit={submitForm}>
             <h2 className='text-3xl text-center font-semibold mb-6'> PRODUCT</h2>
          
            <div className='mb-4'>
               <label className="block text-gray-700 font-bold mb-2"
               >Product Name</label>
               <div>
               <input
                  type='text'
                  id='product_name'
                  name='product_name'
                  className='border rounded w-full py-2 px-3 mb-2'
                  placeholder='Product Name'
                  required  
                  value={ProductName}
                  onChange={(e) => setProductName(e.target.value)}
               />
               </div>
           </div>
       
         
            <div className='mb-4'>
                <label htmlFor="Company" className="block text-gray-700 font-bold mb-2" 
                >Product Detail</label>
                <input 
                   type='text'
                   id='product_details'
                   name='product_details'
                   className='border rounded w-full py-2 px-3'
                   placeholder='Product Detail'
                   value={ProductDetail}
                    onChange={(e) => setProductDetail(e.target.value)}
                />
            </div>
          
          <div className='mb-4'>
               <label htmlFor="contact_email" className="block text-gray-700 font-bold mb-2"
               > Location</label>
               <input 
               type='text'
               id='location'
               name='location'
               className='border rounded w-full py-2 px-3'
               placeholder=' Location'
               required
               value={Location}
               onChange={(e) => setLocation(e.target.value)}
               />
           </div>
           <div className='mb-4'>
              <label htmlFor="contact_phone" className="block text-gray-700 font-bold mb-2"
             
              >Expire Date</label>
              
                 <div className='border rounded w-full py-2 px-3'>
                 <DatePicker selected={date} onChange={(date) => setExpireDate(formatDateFn(date))}  value={ExpireDate}   dateFormat="dd/MM/YYYY"   />
                 </div>
          
            </div>
                                 
                <div className='mb-4'>
                  <label htmlFor="type" className="block text-gray-700 font-bold mb-2"
                  >Company Name</label>                
                    <select   onChange={onCompanyChange}                  
                   className='border rounded w-full py-2 px-3'>
                 <option key={0}>{"Select"}</option>
                      {Company.map(item=>(  //<---React doesn't recognize this object
                        //  <option key={item.id} data-key= {item.id}>{item.ProductName}</option>
                         <option key={item.id} data-key= {item.id}>{item.CompanyName}</option>
                          ))}
                   </select>
              </div>
              
            <div className='mb-4'>
              <label htmlFor="contact_phone" className="block text-gray-700 font-bold mb-2"
              >Product Price </label>
              <input 
                type='tel'
                id='product-price'
                name='product-price'
                className='border rounded w-full py-2 px-3'
                placeholder='Product Price'
                value={ProductPrice}
                onChange={(e) => setProductPrice(e.target.value)}
              />
            </div>
            <div className='mb-4'>
              <label htmlFor="contact_phone" className="block text-gray-700 font-bold mb-2"
              >Quantity</label>
              <input 
                type='tel'
                id='quantity'
                name='quantity'
                className='border rounded w-full py-2 px-3'
                placeholder='Quantity'
                value={Quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div>
            <button 
                     className='bg-indigo-500 hover-indigo-600 text-while font-bold py-2 px-4 rounded-lg w-full
                                 focus:outline-none focus:shadow-outline '
                                 type='submit' style={{ width: '200px', marginLeft: '200px', marginTop:'20px' }}
                   >SAVE</button>

                
            </div>

          
             </form>
             </div>
             </div>
         </section>

  </>
  )
}

export default AddNewProduct