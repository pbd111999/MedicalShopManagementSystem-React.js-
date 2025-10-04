
import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
 import { toast } from "react-toastify";

 import Grid1 from '../components/Grid1';

const CustomerBillPage = ( { deleteCustomerBill} ) => {
  
    const [customer, setCustomerBill] = useState([]);
   const [loading, setLoading]=useState(true);
 
   const [rowData, setRowData] = useState([]);
   const { customerbillId } = useParams();
   const navigate = useNavigate();

   

   const onDeleteClick = (customerbillId) =>{
    
    const confirm = window.confirm('Are you sure you want to delete this record? ')
    if (!confirm) return;

    deleteCustomerBill(customerbillId);

    toast.success('Customer Bill Delete Successfully');

    navigate('/CustomerBillDetails-Data')
   }
   useEffect( () => {
    const fetchCustomer = async () =>{
        try
        {
            const URL="/api/customerbill/"+customerbillId;
            const res = await fetch(URL);
            const data = await res.json();
            setCustomerBill(data);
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
      const fetchCustomerItem  = async () =>{
        try
        { 
             const URL="/api/customerbillitem/"+customerbillId ;
             const res = await fetch(URL);
            const data = await res.json();
            setRowData(data);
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
    fetchCustomerItem();

   },[]);


  return (
   <>
      <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/CustomerBillDetails-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Back To Client Data
             </Link>
         </div>
       </section>

       
       <section className="bg-indigo-50">
         <div className="container m-auto py-10 px-6">
             <div className="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6" >
                 <main>
                     <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
                          <p className="text-orange-700"></p>
                             <h1 className="text-gray text-lg font-bold mb-6">{customer.CustomerName} </h1> 
                         <div className="text-gray-500 mb-4 flex align-middle justify-center md:justify-start">
                        
                         </div>
                     </div>

                      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                         <h3 className="text-red-800 text-lg font-bold mb-6">
                         Sales Date
                         </h3>
                         
                          
                         <p className="my-2">{customer.SalesDate}</p>

                        <hr className="my-4"/>


                   
                     </div>
                     <div className="bg-white p-6 rounded-lg shadow-md mt-6"  style={{ height: '450px', width: '850px' }} >
                        

                   
                     
                     <div 
                     
                //  className="ag-theme-quartz" // applying the Data Grid theme
                  style={{ height: '200px', width: '800px' }} // the Data Grid will fill the size of the parent container
                  >
           
                     <Grid1 rowData={customer.rowData?customer.rowData:[] } />
                     {/* <GridView/> */}
                 {/* <DataGrid rows={rowData}></DataGrid> */}
                 
             </div>
             </div>
                 </main>

                <aside>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                         <div className="Heading">
                         <h3 className="text-xl font-bold mb-6">Customer Info</h3>
                         </div>
                           

                         <p className="my-2"></p>

                         <hr className="my-4"/>
                         <h3 className="text-xl"> Customer Name:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.CustomerName}</p>  
                         <h3 className="text-xl"> Sales Date:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.SalesDate}</p>  
                         <h3 className="text-xl"> GST:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.GST}</p>  
                         <h3 className="text-xl"> CGST:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.CGST}</p>  
                         <h3 className="text-xl"> SGST:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.SGST}</p>  
                         <h3 className="text-xl"> GSTAmount:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.GSTAmount}</p>  
                         <h3 className="text-xl"> SubTotal:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.SubTotal}</p>                  
                         <h3 className="text-xl">Payment Mode:</h3>
                         <p className="my-2 bg-indigo-100 p-2 font-bold">{customer.PaymentMode}</p>  
                       
                 </div> 
                 <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                   
                
                         <button onClick={ () => onDeleteClick(customer.id) } 
                         
          
                                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 
                                rounded-full w-full
                                 focus:outline-none focus:shadow-outline mt-4 block">
                                 Delete 
                       </button>
                 </div>                   
                 </aside>
             </div>
         </div>
       </section>
   </>
  
  );
};

const jobLoader = async ({ params }) =>{
    const res = await fetch(`/api/jobs/${params.id}`);
    const data = await res.json()
}

export default CustomerBillPage

// import React from 'react'

// const CustomerBillPage = () => {
//   return (
//     <div>CustomerBillPage</div>
//   )
// }

// export default CustomerBillPage

