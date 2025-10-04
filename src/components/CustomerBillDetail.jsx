import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CustomerBill from '../pages/CustomerBill';



const CustomerBillDetail = () => {
    
  
    const [customer, setCustomers] = useState([]);
    const [loading, setLoading]=useState(true);
    const [BillId, setBillId]=useState(true);
 
    useEffect( () => {
     const fetchCustomer = async () =>{
         try
         { 
              const URL="/api/customerbill/" ;
              const res = await fetch(URL);
             const data = await res.json();
            const maxId = data.reduce(              
                (max, character) => (character.id > max ? character.id : max),
                data[0].id
              );       

              setBillId(maxId);
             setCustomers(data);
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

    
<section className='bg-blue-50 px-4 py-10'>
      <div className='Create'>
    
       <Link
            // to={'/customer-Bill/'}
            to={`/customer-Bill/${BillId}`}
            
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
                    {customer.map((customerbills) =>(
                   
                   <div className='bg-white rounded-xl  shadow-md relative'>
        <div className='p-4'>
            <div className='mb-6'>
                  {/* <div className='text-xl font-bold'>{customerbills.ProductName}</div>
            <div className='border border-gray-100 mb-5'></div>  */}
                
            </div>
           
            {/* <div className='text-xl font-bold'>{customerbills.ProductName}</div>
            <div className='border border-gray-100 mb-5'></div> */}
            {/* <h3 className='text-gray-600 my-5'>{customerbills.Quantity}</h3>
            <div className='border border-gray-100 mb-5'></div>
            <h3 className='text-gray-600 my-5'>{customerbills.Price}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{customerbills.Total}</h3> */}
                {/* <div className='border border-gray-100 mb-5'></div> */}

                    <div className='text-indigo-500 mb-5'>{customerbills.CustomerName}</div>
            <div className='border border-gray-100 mb-5'></div> 
            <h3 className='text-indigo-500 mb-5'>{customerbills.SalesDate}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{customerbills.GST}</h3>
                <div className='border border-gray-100 mb-5'></div>
             
                <h3 className='text-gray-600 my-5'>{customerbills.CGST}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{customerbills.SGST}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{customerbills.GSTAmount}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{customerbills.SubTotal}</h3>
                <div className='border border-gray-100 mb-5'></div>
                <h3 className='text-gray-600 my-5'>{customerbills.PaymentMode}</h3>
                <div className='border border-gray-100 mb-5'></div>
               
           
            <Link
            to={`/CustomerBill-Details/${customerbills.id}`}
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

export default CustomerBillDetail


// import React from 'react'

// const CustomerBillDetail = () => {
//   return (
//     <div>CustomerBillDetail</div>
//   )
// }

// export default CustomerBillDetail