import React from 'react'
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { Link } from 'react-router-dom';

const UpdateStock = () => {

  const [ProductName, setProductName] = useState('');
  const [Product, setProduct] = useState([]);
  const [CurrentQuantity, setCurrentQuantity] = useState('');
  const [CurrentPrice, setCurrentPrice] = useState('');


   const SelectItem = async (product) => {
    const selectedIndex = product.options.selectedIndex;
    const productId = product.options[selectedIndex].getAttribute('data-key');
    const URL = "/api/products/" + productId;
    const res = await fetch(URL);
    const data = await res.json();  
    setProductName(data.ProductName)         
    setCurrentPrice(data.ProductPrice)
    setCurrentQuantity(data.Quantity)
   }

    useEffect( () => {
    const getProduct = async()=>{
    const URL ="/api/products";
    const res = await fetch(URL);
    const data =  await res.json();
    console.log(data)
    let Products = []
    data.forEach(row=>{
      Products.push({"id":row.id,"ProductName":row.ProductName})
    },[]);
    console.log(Products)
    setProduct(Products);         
   }
     
      getProduct();          
     },[]);


  return (
    <>
     <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/UpdateStock-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/>Go Back
             </Link>
         </div>
       </section>

    <section className='bg-indigo-50'>
     <div className='container m-auto max-w-2xl py-24'>
         <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0'>
           {/* <form onSubmit={submitForm}> */}
           <form >
             <h2 className='text-3xl text-center font-semibold mb-6'>UPDATE STOCK</h2>
            
            <div className='mb-4'>
   
                  <label htmlFor="type" className="block text-gray-700 font-bold mb-2"
                  >Product Name</label>
                  <select   
                     className='border rounded w-full py-2 px-3'
                     onChange={(e) => SelectItem(e.target)}> 
                      <option key={0}>{"Select"}</option>              
                      {Product.map(item=>(  //<---React doesn't recognize this object
                         <option key={item.id} data-key= {item.id}>{item.ProductName}</option>
                          ))}
                   </select>
               
               </div> 
           
            <div className='mb-4'>
                <label htmlFor="Company" className="block text-gray-700 font-bold mb-2" 
                >Current Quantity</label>
                <input 
                   type='text'
                   id='current_quantity'
                   name='current_quantity'
                   className='border rounded w-full py-2 px-3'
                   placeholder='Current Quantity'
                    readOnly='true'
                   value={CurrentQuantity}
                   onChange={(e) => setCurrentQuantity(e.target.value)}
                />
            </div>
         
          <div className='mb-4'>
               <label htmlFor="contact_email" className="block text-gray-700 font-bold mb-2"
               > Current Price</label>
               <input 
               type='text'
               id='quantity'
               name='quantity'
               className='border rounded w-full py-2 px-3'
               placeholder='CurrentPrice'
                readOnly='true'
               value={CurrentPrice}
                onChange={(e) => setCurrentPrice(e.target.value)}
               />
           </div>         
             </form>
             </div>
             </div>
         </section>

  </>
  )
}

export default UpdateStock