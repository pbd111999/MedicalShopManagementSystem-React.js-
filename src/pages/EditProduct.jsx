

import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { Link } from 'react-router-dom';
import DateTimePicker from 'react-datetime-picker';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";



const EditProduct = ({ProductUpdate}) => {
 const [date, setDate] = useState(new Date());

 const  [products, setProduct] = useState('');
 const [ProductName, setProductName] = useState('');
 const [ProductDetail, setProductDetail] = useState('');
 const [Location, setLocation] = useState('');
 const [ExpireDate, setExpireDate] = useState('');
 const [CompanyName, setCompanyName] = useState('');
 const [ProductPrice, setProductPrice] = useState('');
 const [Quantity, setQuantity] = useState('');
    //const [id,setID] = useState('');
    const navigate =useNavigate();
    const {productId}  = useParams();

    const submitForm = (e) =>{
        e.preventDefault();
        const Product = {
          productId,
          ProductName,
          ProductDetail,
          Location,
          ExpireDate,
          CompanyName,
          ProductPrice,
          Quantity
        }
        ProductUpdate(Product);

        toast.success('Record Update Successfully');

        return navigate('/Product-Data');
      }
     
      useEffect( () => {
        const fetchProduct = async () =>{
            try
            {
                const URL="/api/products/"+productId;
                const res = await fetch(URL);
                const data = await res.json();
                setProduct(data);
                setProductName(data.ProductName)
                setProductDetail(data.ProductDetail)
                setLocation(data.Location)
                setExpireDate(data.ExpireDate)
                setCompanyName(data.CompanyName)
                setProductPrice(data.ProductPrice)
                setQuantity(data.Quantity)
               // setID(data.id);
            }
            catch (error)
            {
                console.log ('Error fetching data',error);
            }
            finally
            {
                setLoading(false);
            }
        }
        fetchProduct();
      },[]);
      const formatDateFn = (date) => {
        const selectedDate = new Date(date)
        return selectedDate.getDate() + "/"+ parseInt(selectedDate.getMonth()+1) +"/"+ selectedDate.getFullYear();
      } 
    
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
               <select
                 id='item_name'
                 name='item_name'
                 className='border rounded w-full py-2 px-3'

                 required 
                  value={CompanyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                 >
                   <option key={0}>{"Select"}</option>
                <option value="Cipla">Cipla</option>
                <option value="Alkem Laboratories">Alkem Laboratories</option>
                <option value="Ajanta pharma">Ajanta pharma</option>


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

export default EditProduct