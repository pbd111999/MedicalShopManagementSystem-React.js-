import React from 'react'
import { useState ,useEffect} from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { Button, Select } from '@mui/material';

import DatePicker from "react-datepicker";

import DateTimePicker from 'react-datetime-picker';
//import 'react-datetime-picker/dist/DateTimePicker.css';
//import 'react-calendar/dist/Calendar.css';
//import 'react-clock/dist/Clock.css';
// import DataGrid from "../components/DataGrid"
// import GridView from '../components/GridView';
import Grid1 from '../components/Grid1';

const CustomerBill = ({ CustomerBillSave, ProductUpdate }) => {
   const [date, setDate] = useState(new Date());

    const [CustomerName, setCustomerName] = useState('');
    const [Customer, setCustomer] = useState([]);
    const [SalesDate, setSalesDate] = useState('');
    const [ProductName, setProductName] = useState('');
    const [Product0, setProduct0] = useState([]);
    const [Quantity, setQuantity] = useState('');
    const [CurrentQuantity, setCurrentQuantity] = useState('');
    const [Price, setPrice] = useState('');
    const [Total,setTotal] = useState('');
    const [ProductDetail, setProductDetail] = useState('');
    const [Location, setLocation] = useState('');
    const [ExpireDate, setExpireDate] = useState('');
    const [CompanyName, setCompanyName] = useState('');
      
    const [TotalAmount,setTotalAmount] = useState('');
    const [GST,setGST] = useState('');
    const [CGST ,setCGST] = useState('');
    const [SGST,setSGST] = useState('');
    const [GSTAmount,setGSTAmount] = useState('');
    const [SubTotal,setSubTotal] = useState('');
    const [PaymentMode,setPaymentMode] = useState('');
    const [Grid,setGrid] = useState([]);
    const [rowData, setRowData] = useState([]);
    const [ProductrowData, setProductrowData] = useState([]);
    const navigate =useNavigate();
    const {BillId}  = useParams();
    const [productId, setproductId] = useState('');
    //const {productId}  = useParams();

    const submitForm = (e) =>{
        e.preventDefault();
        const id= (parseInt(BillId)  + 1).toString();
          
        
        
        const newCustomerBill = {
         id,
         CustomerName,
         SalesDate,
         // ProductName,
         // Quantity,
         // Price,
         // Total,
         TotalAmount,
         GST,
         CGST,
         SGST,
         GSTAmount,
         SubTotal,
         PaymentMode,
         rowData
        }
  
        CustomerBillSave(newCustomerBill);
        
        for (let i = 0; i < ProductrowData.length; i++) {
         ProductUpdate(ProductrowData[i]);

        }
       // BillProduct ();
        toast.success('Record Save Successfully');

        return navigate('/CustomerBillDetails-Data');
    }

      const onAddClick = () =>{
         alert('test');
         ShowGridData();
         ProductData();
         

      }
      const SelectItem = async (product1) => {
         const selectedIndex = product1.options.selectedIndex;
         const productId = product1.options[selectedIndex].getAttribute('data-key');
         const URL = "/api/products/" + productId;
         const res = await fetch(URL);
         const data = await res.json();  
         setProductName(data.ProductName)         
         setPrice(data.ProductPrice)
         setCurrentQuantity(data.Quantity) 
         setproductId(data.productId)
         setCompanyName(data.CompanyName)
         setExpireDate(data.ExpireDate)
         setLocation(data.Location)
         setProductDetail(data.ProductDetail)       
        }
        const CheckQuantity = (value) =>{
        
         if (parseInt(value) > parseInt(CurrentQuantity)){
            alert('Current Stock Is Not Avilable')
        
         
        }
        else{
         setQuantity(value)}
        }
        

      const  onProductChange=(e)=>{
         setProductName(e.target.value);
         SelectItem(e.target);
      }

      const  onCustomerChange=(e)=>{
         setCustomerName(e.target.value);
      }

      const ShowGridData =async()=>{     
       const id=rowData.length+1;
       const Grid ={"id":id,"ProductName":ProductName,"Quantity":Quantity,"price":Price,"Total":Total}; 
        setRowData([...rowData, Grid]);       
         console.log("rowData"+rowData)
         setTotals(Grid);
         
      } 
      const BillProduct =async()=>{ 
         const id=(parseInt(BillId)  + 1).toString();
       
           for (let i = 0; i < rowData.length; i++) {
            const ProductDetail = {"id":id,"ProductName":rowData[i].ProductName,"Quantity":rowData[i].Quantity,"Price":rowData[i].price,"Total":rowData[i].Total};
            BillProductDetail(ProductDetail);
         }
         
       }

       const BillProductDetail = async(ProductDetail) =>{
         const res = await fetch('/api/customerbillitem',{
         method:'POST',
         headers:{
           'Content-Type':'application/json',
         },
         body:JSON.stringify(ProductDetail),
       });
       return;
     }
     //const ProductDetail = {"id":id,"ProductName":rowData[i].ProductName,"Quantity":rowData[i].Quantity,"ProductPrice":rowData[i].ProductPrice,"CompanyName":rowData[i].CompanyName,"ExpireDate":rowData[i].ExpireDate,"Location":rowData[i].Location,"ProductDetail":rowData[i].ProductDetail};
     const ProductData =async()=>{    
      var QuantityResult = parseInt(CurrentQuantity) - parseInt(Quantity);
         const ProductDetails = {"productId":productId,"ProductName":ProductName,"ProductDetail":ProductDetail,"Quantity":QuantityResult,"ProductPrice":Price,"CompanyName":CompanyName,"ExpireDate":ExpireDate,"Location":Location};
         setProductrowData([...ProductrowData, ProductDetails]);       
         console.log("ProductrowData"+ProductrowData)
      
        //setProductrowData(ProductDetails);
    }
    
  
      const deleteRow = (d) => {
         alert('test');
         //   const newArr = [...rowData];
         const Selectrow=[...rowData];
           const index = rowData.findIndex((rowData) => rowData.id === d);
           Selectrow.splice(index, 1);
           setRowData(Selectrow); 
         
           deleterowtotal(Selectrow);
           toast.success('Row Delete Successfully');
           
   }
   

      const setToalAmount = ()=>{
        var result = parseInt(Quantity) * parseInt(Price);
         if (!isNaN(result)) {
           setTotal(result);       
      }
   }
  // const QuantitySubstract = ()=>{
     // var result = parseInt(CurrentQuantity) - parseInt(Quantity);
     //  if (!isNaN(result)) {
     //    setCurrentQuantity(result);       
  //  }
//}
   const deleterowtotal =(deleteRow)=>{
      let Total = 0
            for(let i = 0 ; i < deleteRow.length ; i++){
              let count= parseInt(deleteRow[i].Total)
              Total += count
             }
             if (!isNaN(Total)) {
               setTotalAmount(Total);
               calculateGST(Total);
               //deleteRow();
              
              }
   }
      const setTotals = (newrow)=>{
            let Total = 0
            for(let i = 0 ; i < rowData.length ; i++){
              let count= parseInt(rowData[i].Total)
              Total += count
             }
             if (newrow) {
             let count1= parseInt(newrow.Total)
             Total += count1; 
             }          
              if (!isNaN(Total)) {
               setTotalAmount(Total);
               calculateGST(Total);
              
              }
          
            }
            const  calculateGST=(TAmount)=>{
               var GST = parseInt(TAmount) *12/100;
                var CGST = parseInt(TAmount)*6/100;
                var SGST= parseInt(TAmount)*6/100;
                 setGST(GST);
                 setCGST(CGST);
                 setSGST(SGST);
   
               
               const GSTAmount = GST + CGST + SGST ;
               const SubTotal = TAmount + GSTAmount; 
               setGSTAmount(GSTAmount);
               setSubTotal(SubTotal);
             } 
             const formatDateFn = (date) => {
               const selectedDate = new Date(date)
               return selectedDate.getDate() + "/"+ parseInt(selectedDate.getMonth()+1) +"/"+ selectedDate.getFullYear();
             } 
             



      useEffect( () => {
        const getCustomer = async () =>{
            const URL= "/api/customerdetails";
            const res = await fetch(URL);
            const data = await res.json();
            console.log(data) 
           //setCustomerName(data) 
              let Customers = []
               data.forEach(row=>{
                Customers.push({"id":row.id,"CustomerName":row.CustomerName})
            },[]);
             console.log(Customers)
            setCustomer(Customers);

            }          
            const getProduct = async()=>{
              const URL ="/api/products";
              const res = await fetch(URL);
              const data =  await res.json();
              console.log(data)
              //setProductName(data)
              let Products = []
              data.forEach(row=>{
                Products.push({"id":row.id,"ProductName":row.ProductName})
              },[]);
              console.log(Products)
              setProduct0(Products);         
          }
          

            getCustomer();
            getProduct();   
                  
          },[]);
      
      
  return (
    <>
      <section>
         <div className="container m-auto py-6 px-6 ">
             <Link 
               to='/CustomerBillDetails-Data'
               className="text-indigo-500 hover:text-indigo-600 flex items-center"> 
              <FaArrowLeft className="mr-2"/> Go Back
             </Link>
         </div>
       </section>

       <section className='bg-indigo-50' style={{height:'1800px'}}>
        <div className='container  max-w-2xl py-24'style= {{width: '1150px' ,height:'1400px', marginLeft: '50px'}}  >
            <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0' style= {{width: '1150px' ,height:'1600px', marginLeft: '50px'}}>
               <form  style= {{width: '1150px',height:'1400px', marginLeft: '50px'}} onSubmit={submitForm}> 
              
                <h2 className='text-3xl text-center font-semibold mb-6 'style={{marginLeft:'-130px'}}>Customer Bill</h2>
                <div   className='border rounded ' style= {{width: '1000px',height:'350px',marginTop:'50px'}}>

             <div style= {{width: '100%',marginLeft:'30px'}}>
               <div className='mb-4' style= {{width: '44%',float:'left',marginTop:'50px',marginLeft:'75px'}}>
                  <label className=" text-gray-700 font-bold mb-2"
                  >Customer Name :-</label>
              
                   <select onCustomerChange={this}
                    className='border rounded  py-2 px-3'
                   style={{ width: '220px', marginLeft: '20px'}}
                   onChange={(e) => setCustomerName(e.target.value)}> 
                <option key={0}>{"Select"}</option>
                      {Customer.map(item=>(  //<---React doesn't recognize this object
                         <option key={item.id}>{item.CustomerName}</option>
                          ))}
                   </select>
                  
              </div>
      
               <div className='mb-4'style= {{width: '40%',float:'left',marginTop:'50px' }}>
                   <label htmlFor="Company" className=" text-gray-700 font-bold mb-2" 
                   >Sales Date :-</label>
                   <div>
                    <div className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '220px', marginLeft: '117px',marginTop:'-30px' }}>
                 
                    
                  <DatePicker selected={date} onChange={(date) => setSalesDate(formatDateFn(date))}  value={SalesDate}   dateFormat="dd/MM/YYYY"   /> 
                  </div>
                 </div>
                 
               </div>
               </div>
               <div style= {{width: '100%' ,marginLeft:'30px'}}>
             <div className='mb-4'style= {{width: '45%',float:'left',marginLeft:'90px'}}>
                  <label htmlFor="contact_email" className=" text-gray-700 font-bold mb-2"
                  > Product Name :-</label>
                 
                    <select   onChange={onProductChange} 
                  
                    className='border rounded  py-2 px-3'
                  
                   style={{ width: '220px', marginLeft: '20px'}}>
                 <option key={0}>{"Select"}</option>
                      {Product0.map(item=>(  //<---React doesn't recognize this object
                        //  <option key={item.id} data-key= {item.id}>{item.ProductName}</option>
                         <option key={item.id} data-key= {item.id}>{item.ProductName}</option>
                          ))}
                   </select>
              </div>
              <div className='mb-4' style= {{width: '40%',float:'left'}}>
                 <label htmlFor="contact_phone" className=" text-gray-700 font-bold mb-2"  style={{  marginLeft: '-9px' }}
                 >Qauntity :-</label>
                 <input  
                   type='tel'
                   id='quantity'
                   name='quantity'
                   className='border rounded w-full py-2 px-3'
                   placeholder='Quantity'
                  
                   style={{ width: 'auto', marginLeft: '20px' }}
                   value={Quantity}
                  // onClick={CheckQuantity}
                   onChange={(e) => CheckQuantity(e.target.value)}
                   onKeyUp={setToalAmount}
                 />
               </div>
               
               </div>
               
               <div style= {{width: '100%' ,marginLeft:'30px'}}>
                   <div className='mb-4'style= {{width: '45%',float:'left',marginLeft:'25px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'48px'}}
                  >Current Quantity :-</label>
                  <input
                     type='text'
                     id='price1'
                     name='price1'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: 'auto', marginLeft: '20px' }}
                     placeholder='Current Quantity'
                    readOnly='true'
                     value={CurrentQuantity}
                     onChange={(e) => setCurrentQuantity(e.target.value)}
                  />
              </div>
               
              <div className='mb-4'style= {{width: '40%',float:'left'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'85px'}}
                  >Total :-</label>
                  <input 
                     type='text'
                     id='total'
                     name='total'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: 'auto', marginLeft: '20px' }}
                     placeholder='total'
                     readOnly='true'
                  //   onclick="add_number()"
                     value={Total}
                     onChange={(e) => setTotal(e.target.value)}
                     // onKeyUp={setTotals}
                  />
              </div>
              </div>
              <div style= {{width: '100%' ,marginLeft:'30px'}}>
             
               <div className='mb-4'style= {{width: '45%',float:'left',marginLeft:'25px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'135px'}}
                  >Price :-</label>
                  <input
                     type='text'
                     id='price1'
                     name='price1'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: 'auto', marginLeft: '20px' }}
                     placeholder='Price'
                     onKeyUp={setToalAmount}
                      readOnly='true'
                     value={Price}
                     onChange={(e) => setPrice(e.target.value)}
                  />
              </div>
              <button onClick={ () => onAddClick() } 
                 
                     className='bg-indigo-500 hover-indigo-600 text-while font-bold py-2 px-4 rounded-lg w-full
                                 focus:outline-none focus:shadow-outline '
                                 type='button' style={{ width: '100px', marginLeft: '155px'}}
                   >ADD</button>

              </div>

              </div>

              <div 
                 className="ag-theme-quartz" // applying the Data Grid theme
                  style={{ height: '200px', width: '800px',marginTop:'50px',marginLeft:'100px' }} // the Data Grid will fill the size of the parent container
                  >
           
                     <Grid1 rowData={rowData } deleteRow={deleteRow}/>
                     {/* <GridView/> */}
                 {/* <DataGrid rows={rowData}></DataGrid> */}
                 
             </div>
             <div className='border rounded ' style= {{width: '400px',height:'520px',marginTop:'250px',marginLeft:'600px'}}>
             <div className='mb-4'style={{marginLeft:'70px',marginTop:'40px'}} >
                  <label className=" text-gray-700 font-bold mb-2"  style={{marginLeft:'-13px'}}
                  >Total Amount :-</label>
                  <input
                     type='text'
                     id='total-amount'
                     name='total-amount'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '160px', marginLeft: '20px' }}
                     placeholder='Total Amount'
                     readOnly='true'
                     value={TotalAmount}
                     onChange={(e) => setTotalAmount(e.target.value)}
                  />
              </div>
              
              <div className='mb-4' style={{marginLeft:'70px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'7px'}}
                  >GST (12%) :-</label>
                  <input
                     type='text'
                     id='gst'
                     name='gst'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '160px', marginLeft: '20px' }}
                     placeholder='GST'
                      readOnly='true'
                     onKeyUp={setGSTAmount}
                     value={GST}
                     onChange={(e) => setGST(e.target.value)}
                  />
              </div>
              <div className='mb-4' style={{marginLeft:'70px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'5px'}}
                  >CGST (6%) :-</label>
                  <input
                     type='text'
                     id='cgst'
                     name='CGST'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '160px', marginLeft: '20px' }}
                     placeholder='CGST'
                     onKeyUp={setGSTAmount}
                      readOnly='true'
                     value={CGST}
                     onChange={(e) => setCGST(e.target.value)}
                  />
              </div>
              
       
              <div className='mb-4'style={{marginLeft:'70px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'4px'}}
                  >SGST (6%) :-</label>
                  <input
                     type='text'
                     id='SGST'
                     name='SGST'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '160px', marginLeft: '20px' }}
                     placeholder='SGST'
                      readOnly='true'
                     onKeyUp={setGSTAmount}
                     value={SGST}
                     onChange={(e) => setSGST(e.target.value)}
                  />
              </div>
              <div className='mb-4' style={{marginLeft:'70px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'-10px'}}
                  >GST Amount :-</label>
                  <input
                     type='text'
                     id='gst_amount'
                     name='gst_amount'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '160px', marginLeft: '20px' }}
                     placeholder='GST Amount'
                     readOnly='true'
                     value={GSTAmount}
                     onChange={(e) => setGSTAmount(e.target.value)}
                  />
              </div>
              
              <div className='mb-4' style={{marginLeft:'70px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'16px'}}
                  >Sub Total :-</label>
                  <input
                     type='text'
                     id='sub_total'
                     name='sub_total'
                     className='border rounded w-full py-2 px-3 mb-2'
                     style={{ width: '160px', marginLeft: '20px' }}
                     placeholder='Sub Total'
                      readOnly='true'
                     value={SubTotal}
                     onChange={(e) => setSubTotal(e.target.value)}
                  />
              </div>
              <div className='mb-4' style={{marginLeft:'70px'}}>
                  <label className=" text-gray-700 font-bold mb-2" style={{marginLeft:'-25px'}}
                  >Payment Mode :-</label>
                <select
                 id='payment-mode'
                 name='payment-mode'
                 className='border rounded  py-2 px-3'
                 style={{ width: '160px', marginLeft: '20px' }}
                
                  value={PaymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                 >
                   <option key={0}>{"Select"}</option>
                   <option value="Cash"> Cash</option>
                   <option value="G-Pay">G-Pay</option>
                   <option value="Phone-Pay">Phone-Pay</option>
                </select>
              </div>
              
              </div>
               <div>
                   <button 
                     className='bg-indigo-500 hover-indigo-600 text-while font-bold py-2 px-4 rounded-lg w-full
                                 focus:outline-none focus:shadow-outline '
                                 type='submit' style={{ width: '200px', marginLeft: '400px', marginTop:'40px' }}
                   >SAVE</button>
  
               </div>
      
                </form>
                </div>
                </div>
            </section>

     </>
  );

};

export default CustomerBill;
