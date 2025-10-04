
import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ProductPage = ( {deleteProduct} ) => {
    const [Product, setProduct] = useState([]);
   const [loading, setLoading]=useState(true);

   
   const {productId}  = useParams();
   const navigate = useNavigate();

   const onDeleteClick = (productID) =>{
    const confirm = window.confirm('Are you sure you want to delete this record? ')
    if (!confirm) return;

    deleteProduct(productID);

    toast.success('Product Delete Successfully');

    navigate('/Product-Data')
   }

//alert(clientId);
   useEffect( () => {
    const fetchJobs = async () =>{
        try
        {
            const URL="/api/products/"+productId;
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
   <>
      <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/Product-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Back To Product Data
             </Link>
         </div>
       </section>

       
       <section className="bg-indigo-50">
         <div className="container m-auto py-10 px-6">
             <div className="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6" >
                 <main>
                     <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
                         <div className=" text-3xl font-bold mb-4">{Product.ProductName}</div>
                         <div className="text-gray-500 mb-4 flex align-middle justify-center md:justify-start">
                            <FaMapMarker className="text-orange-700 mr-1"/>
                             <p className="text-orange-700"></p>
                             <h1 className="text-gray-500 mb-4">{Product.Location} </h1>
                         </div>
                        
                        
                     </div>

                      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                        
                         <p className="my-2">{Product.CompanyName}</p>
                         <p className="my-2">{Product.ProductDetails}</p>
                          
                         {/* <p className="my-2">{Company.ContactPerson}</p> */}

                        <hr className="my-4"/>


                   
                     </div>
                 </main>

                <aside>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="Heading">
                         <h3 className="text-xl font-bold mb-6 ">Product Info</h3>

                         </div>    

                         <p className="my-2"></p>

                         <hr className="my-4"/>

                         <h3 className="text-xl"> Product Name:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.ProductName}</p>  

                         <h3 className="text-xl"> Product Detail:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.ProductDetail}</p>  
                         
                         <h3 className="text-xl"> Location:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.Location}</p>  
                  
                         <h3 className="text-xl">Expire Date:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.ExpireDate}</p>  
                  
                         <h3 className="text-xl">Company Name:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.CompanyName}</p>  
                  
                         <h3 className="text-xl">Product Price:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.ProductPrice}</p>  
                  
                         <h3 className="text-xl">Quantity:</h3>

                         <p className="my-2 bg-indigo-100 p-2 font-bold">{Product.Quantity}</p>  
                  
                    


                         {/* <p className="my-2 bg-indigo-100 p-2 font-bold">
                          {' '}
                         {Company.MobileNo}
                       </p>   */}
                 </div> 
                 <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                   
                    <Link
                    to={`/edit-product/${Product.id}`}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white text-center font-bold py-2 px-4 rounded-full
                                   w-fill focus:outline-none focus:shadow-outline mt-4 block">
                         Update
                        </Link>
                        <button   onClick={ () => onDeleteClick(Product.id)}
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

export default ProductPage