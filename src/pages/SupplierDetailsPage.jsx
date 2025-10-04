
import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link, Navigate } from "react-router-dom";
import { toast } from "react-toastify";

const SupplierDetailsPage = ( {DeleteSupplier} ) => {
    const [SupplierDetails, setSupplierDetails] = useState([]);
   const [loading, setLoading]=useState(true);

   const {supplierId} =useParams();
   const navigate = useNavigate();

   const onDeleteClick = (supplierDetailsID) =>{
    const confirm = window.confirm('Are you sure you want to delete this record? ')
    if (!confirm) return;

    DeleteSupplier(supplierDetailsID);

    toast.success('Supplier Delete Successfully');

    Navigate('/SupplierDetails-Data')
   }
//alert(clientId);
   useEffect( () => {
    const fetchJobs = async () =>{
        try
        {
            const URL="/api/supplierdetails/"+supplierId;
            const res = await fetch(URL);
            const data = await res.json();
            setSupplierDetails(data);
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
               to='/SupplierDetails-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Back To Supplier Data
             </Link>
         </div>
       </section>

       
       <section className="bg-indigo-50">
         <div className="container m-auto py-10 px-6">
             <div className="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6" >
                 <main>
                     <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
                         <div className=" text-3xl font-bold mb-4">{SupplierDetails.SupplierName}</div>  
                     </div>
                     <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                         <h3 className="text-red-800 text-lg font-bold mb-6">
                          Supplier Address
                         </h3>
                         
                          
                         <p className="my-2">{SupplierDetails.Address}</p>

                        <hr className="my-4"/>


                   
                     </div>
{/* 
                     <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                         <h3 className="text-red-800 text-lg font-bold mb-6">
                           OBJECTIVES
                         </h3>

                         <p className="mb-4"></p>
                         <h3 className="text-indigo-800 text-lg font-bold mb-2">
                            To provide the highest standards of quality health career
                            servicefor the people of Barotac Nuevo and the nearby towns
                            accessible to the dlagnostic center.
                         </h3>
                         <h3 className="text-indigo-800 text-lg font-bold mb-2">
                            It is committed to provide competent medical staffs with neccerary
                            professional skills,attitudes and integrity to become an excellent 
                            health care provider in the town and its neighboring community.
                         </h3>
                         <h3 className="text-indigo-800 text-lg font-bold mb-2">
                           To follow prescribed procedures and standard as mandated by the DOD
                           Health Facilities and Services Regulatory Bureau.
                         </h3>
                     </div> */}
                     
                 </main>

                <aside>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="HeadingSupplier">
                         <h3 className="text-xl font-bold mb-6 ">Supplier Details Info</h3>

                         </div>    

                         <p className="my-2"></p>

                         <hr className="my-4"/>

                         <h3 className="text-xl"> Supplier Name :</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{SupplierDetails.SupplierName}</p>  

                         <h3 className="text-xl">  Address:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{SupplierDetails.Address}</p>  
                         
                         <h3 className="text-xl"> Email ID:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{SupplierDetails.Email}</p>  

                         <h3 className="text-xl"> Mobile No:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{SupplierDetails.MobileNo}</p>  
                  
                  
                       

                         

                         {/* <p className="my-2 bg-indigo-100 p-2 font-bold">
                          {' '}
                         {Company.MobileNo}
                       </p>   */}
                 </div> 
                 <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                   
                    <Link
                    to={`/edit-supplier/${SupplierDetails.id}`}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white text-center font-bold py-2 px-4 rounded-full
                                   w-fill focus:outline-none focus:shadow-outline mt-4 block">
                         Update
                        </Link>
                        <button onClick={ () => onDeleteClick(SupplierDetails.id)}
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

export default SupplierDetailsPage