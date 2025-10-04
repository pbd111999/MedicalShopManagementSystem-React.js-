import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AddNewProduct from '../pages/AddNewProduct';

const Product = () => {
    
    const [products, setProduct] = useState([]);
    const [loading, setLoading]=useState(true);
 
    useEffect( () => {
     const fetchJobs = async () =>{
         try
         { 
              const URL="/api/products";
              const res = await fetch(URL);
             const data = await res.json();
             setProduct(data);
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
       fetchJobs();
 
    },[]);
return (

    
<section className='bg-blue-50 px-4 py-10'>
      <div className='CreateProduct'>
    
      <Link
            to={'/add-Product'}
              className='h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm'>
                CREATE
          </Link>  
     </div>
   <div className='container-xl lg:Container m-auto'>
       <h2 className='text-3xl font-bold text-indigo-500 mb-6 text-center'>
       
       </h2>
       <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

            {loading ? (
           <h2>Loading...</h2>
       ) : (
         
               <>
                    {products.map((Product) =>(
                   
                   <div className='bg-white rounded-xl  shadow-md relative'>
        <div className='p-4'>
            <div className='mb-6'>
                <div className=' text-xl font-bold'>{Product.ProductName}</div>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{Product.ProductDetail}</h3>
                <div className='border border-gray-100 mb-5'></div>
            </div>
           
            <div className='mb-5'>{ Product.Location}</div>
            <div className='border border-gray-100 mb-5'></div>
            <h3 className='text-indigo-500 mb-5'>{Product.ExpireDate}</h3>
            <div className='border border-gray-100 mb-5'></div>
            <h3 className='text-gray-600 my-5'>{Product.CompanyName}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{Product.ProductPrice}</h3>
                <div className='border border-gray-100 mb-5'></div>
           
                <h3 className='text-gray-600 my-5'>{Product.Quantity}</h3>
                <div className='border border-gray-100 mb-5'></div>
           
           
            <Link
            to={`/Product-Details/${Product.id}`}
              className='h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm'>
                Read More
          </Link>  
        </div>
    </div>
           ))}     
               </>
           )} 
        
       </div>
       </div>

 </section>
    

        

);
};

export default Product