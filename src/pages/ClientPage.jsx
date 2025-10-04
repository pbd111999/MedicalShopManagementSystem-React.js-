
 import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { toast } from "react-toastify";



const ClientPage = ( { deleteClient} ) => {
    const [client, setClient] = useState([]);
   const [loading, setLoading]=useState(true);
   

   const {clientId}  = useParams();
   const navigate = useNavigate();

   

   const onDeleteClick = (clientID) =>{
    const confirm = window.confirm('Are you sure you want to delete this record? ')
    if (!confirm) return;

    deleteClient(clientID);

    toast.success('Client Delete Successfully');

    navigate('/NewClient-Data')
   }

//alert(clientId);
   useEffect( () => {
    const fetchJobs = async () =>{
        try
        {
            //alert(id[0]);
            const URL="/api/clients/"+clientId;
            const res = await fetch(URL);
            const data = await res.json();
            setClient(data);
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
               to='/NewClient-Data'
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
                         <div className="text-3xl font-bold mb-4">{client.ClientName}</div>
                         <div className="text-gray-500 mb-4 flex align-middle justify-center md:justify-start">
                            <FaMapMarker className="text-orange-700 mr-1"/>
                             <p className="text-orange-700"></p>
                             <h1 className="text-gray-500 mb-4">{client.Address} </h1>
                         </div>
                     </div>

                      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                         <h3 className="text-red-800 text-lg font-bold mb-6">
                            Description
                         </h3>
                         
                          
                         <p className="my-2">{client.Description}</p>

                        <hr className="my-4"/>


                   
                     </div>
                 </main>

                <aside>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                         <div className="Heading">
                         <h3 className="text-xl font-bold mb-6">Client Info</h3>
                         </div>
                           

                         <p className="my-2"></p>

                         <hr className="my-4"/>
                         <h3 className="text-xl"> Client Name:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{client.ClientName}</p>  
                         <h3 className="text-xl"> Address:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{client.Address}</p>  

                         <h3 className="text-xl"> Email:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{client.Email}</p>  
                  
                         <h3 className="text-xl">Mobile No:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">
                          {' '}
                         {client.MobileNo}
                       </p>  
                 </div> 
                 <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                   
                    <Link
                    to={`/edit-client/${client.id}`}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white text-center font-bold py-2 px-4 rounded-full
                                   w-fill focus:outline-none focus:shadow-outline mt-4 block">
                         Update
                        </Link>
                        <button onClick={ () => onDeleteClick(client.id) }
                        //   <button onClick={ () => onDeleteClick(job.id)}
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

export default ClientPage