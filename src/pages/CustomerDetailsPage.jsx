
import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link, Navigate } from "react-router-dom";
import { toast } from "react-toastify";

const CustomerDetailsPage = ( {DeleteCustomer} ) => {
    const [CustomerDetails, setCustomerDetails] = useState([]);
   const [loading, setLoading]=useState(true);

   
   const {customerId}  = useParams();
   const navigate = useNavigate();

   const onDeleteClick = (customerDetailsID) =>{
    const confirm = window.confirm('Are you sure you want to delete this record? ')
    if (!confirm) return;

    DeleteCustomer(customerDetailsID);

    toast.success('Customer Delete Successfully');

    Navigate('/CustomerDetails-Data')
   }
//alert(clientId);
   useEffect( () => {
    const fetchJobs = async () =>{
        try
        {
            const URL="/api/customerdetails/"+customerId;
            const res = await fetch(URL);
            const data = await res.json();
            setCustomerDetails(data);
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
   <>
      <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/CustomerDetails-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Back To Customer Data
             </Link>
         </div>
       </section>

       
       <section className="bg-indigo-50">
         <div className="container m-auto py-10 px-6">
             <div className="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6" >
                 <main>
                     <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
                         <div className=" text-3xl font-bold mb-4">{CustomerDetails.CustomerName}</div>  
                     </div>
                     <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                         <h3 className="text-red-800 text-lg font-bold mb-6">
                          Customer Address
                         </h3>
                         
                          
                         <p className="my-2">{CustomerDetails.Address}</p>

                        <hr className="my-4"/>


                   
                     </div>

                     
                 </main>

                <aside>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="HeadingSupplier">
                         <h3 className="text-xl font-bold mb-6 ">Customer Details Info</h3>

                         </div>    

                         <p className="my-2"></p>

                         <hr className="my-4"/>

                         <h3 className="text-xl"> Customer Name :</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{CustomerDetails.CustomerName}</p>  

                         <h3 className="text-xl">  Address:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{CustomerDetails.Address}</p>  
                         
                         <h3 className="text-xl"> Email ID:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{CustomerDetails.Email}</p>  

                         <h3 className="text-xl"> Mobile No:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{CustomerDetails.MobileNo}</p>  
                  
                  
                       

                         

                         {/* <p className="my-2 bg-indigo-100 p-2 font-bold">
                          {' '}
                         {Company.MobileNo}
                       </p>   */}
                 </div> 
                 <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                   
                    <Link
                    to={`/edit-customer/${CustomerDetails.id}`}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white text-center font-bold py-2 px-4 rounded-full
                                   w-fill focus:outline-none focus:shadow-outline mt-4 block">
                         Update
                        </Link>
                        <button onClick={ () => onDeleteClick(CustomerDetails.id)}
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

export default CustomerDetailsPage