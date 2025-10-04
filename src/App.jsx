import React from 'react'
import { Route,createBrowserRouter,createRoutesFromElements,RouterProvider} from 'react-router-dom';
// import Navbar from './components/Navbar'
// import Hero from './components/Hero'
// import HomeCards from './components/HomeCards'
// import JobListings from './components/JobListings'
// import ViewAllJobs from './components/ViewAllJobs'
import MainLayout from './layouts/MainLayout';
import LoginLayout from './layouts/LoginLayout';
import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import NotFoundPage from './pages/NotFoundPage';
// import JobPage from './pages/JobPage';

import LoginPage from './pages/LoginPage';
import ProfileName from "./pages/ProfileName";

import AddNewCompany from './pages/AddNewCompany';
import CustomerDetails from './pages/CustomerDetails';
import SupplierDetails from './pages/SupplierDetails';
import UpdateStock from './pages/UpdateStock';
import AddNewProduct from './pages/AddNewProduct';
import LogOut from './pages/LogOut';

 import UpdateStockDetails from './pages/UpdateStockPage';
import CustomerDetailsPage from './pages/CustomerDetailsPage';
import SupplierDetailsPage from './pages/SupplierDetailsPage';
import CustomerBillPage from './pages/CustomerBillPage';




import CompanyData from './pages/CompanyData';
import ProductData from './pages/ProductData';
import CompanyDetails from './pages/CompanyPage';
import ProductDetails from './pages/ProductPage';
import UpdateStockData from './pages/UpdateStockData';
import CustomerDetailsData from './pages/CustomerDetailsData';
import SupplierDetailsData from './pages/SupplierDetailsData';
import EditCompany from './pages/EditCompany';
// import Company from './components/Company';
import EditProduct from './pages/EditProduct';
import EditCustomer from './pages/EditCustomer';
import EditSupplier from './pages/EditSupplier';
import CustomerBill from './pages/CustomerBill';
import CustomerBillDetail from './components/CustomerBillDetail';
import CustomerBillDetailsData from './pages/CustomerBillDetailsData';
import { Table } from '@mui/material';
import Dashbord from './pages/Dashbord';
// import CustomerBill from './pages/CustomerBillDetailsData';
// import Product from './components/Product';




const App = () => {
  
  //add Company
  const AddCompany = async (newCompany) =>{
    const res = await fetch('/api/company',{
      method: 'POST',
      headers:{
        'Content-Type':'application/json',
      },
      body: JSON.stringify(newCompany),
    });
    return;
   
  };
  //add Product
  const AddProduct = async (newProduct) =>{
    const res = await fetch('/api/products',{
      method: 'POST',
      headers:{
        'Content-Type':'application/json',
      },
      body: JSON.stringify(newProduct),
    });
    return;
   
  };
  // add Update Stock
  const AddStock = async (newStock) =>{
    const res = await fetch('/api/stocks',{
      method: 'POST',
      headers:{
        'Content-Type':'application/json',
      },
      body: JSON.stringify(newStock),
    });
    return;
  };
  //add Customer
  const AddCustomer = async(Customer) =>{
    const res = await fetch('/api/customerdetails',{
      method: 'POST',
      headers:{
        'Content-Type':'application/json',
      },
      body: JSON.stringify(Customer),
    });
    return;
  };
  //add Supplier
  const AddSupplier = async(Supplier) =>{
    const res = await fetch('/api/supplierdetails',{
      method: 'POST',
      headers:{
        'Content-Type':'application/json',
      },
      body:JSON.stringify(Supplier),
    });
    return;
  }
  //addCustomerBill
  const AddCustomerBill = async(CustomerBill) =>{
    const res = await fetch('/api/customerbill',{
    method:'POST',
    headers:{
      'Content-Type':'application/json',
    },
    body:JSON.stringify(CustomerBill),
  });
  return;
}
  //delete job
  const deleteClient = async (id) =>{
   const res = await fetch (`/api/clients/${id}`,{
    method: 'DELETE'
   });
    return;
  };
  //delete Company
  const deleteCompany = async (id) =>{
    const res = await fetch (`/api/company/${id}`,{
     method: 'DELETE'
    });
     return;
   };
   //delete Customer
   const DeleteCustomer = async (id) =>{
    const res = await fetch (`/api/customerdetails/${id}`,{
      method: 'DELETE'
    });
    return;
   }
   //delete Supplier
   const DeleteSupplier = async (id) =>{
    const res = await fetch (`/api/supplierdetails/${id}`,{
      method: 'DELETE'
    });
    return;
   }  


   
    //delete Product
  const deleteProduct = async (id) =>{
    const res = await fetch (`/api/products/${id}`,{
     method: 'DELETE'
    });
     return;
   };
    
    //delete Stock
  const deleteStock = async (id) =>{
    const res = await fetch (`/api/stocks/${id}`,{
     method: 'DELETE'
    });
     return;
   };
     //delete Customer Bill
  const deleteCustomerBill = async (id) =>{
    const res = await fetch (`/api/customerbill/${id}`,{
     method: 'DELETE'
    });
     return;
   };
   
   //Update Company
   const Company =async (company) => {
    const res = await fetch(`/api/company/${company.companyId}`,{
      method: 'PUT',
      headers:{
        'Content-Type':'application/json',
      },
      body: JSON.stringify(company),
    });
    return;
   }
   //Update Product
   const Product = async (product) => {
    const res = await fetch(`/api/products/${product.productId}`,{
      method: 'PUT',
      headers:{
        'Content-Type':'application/json',
      },
      body:JSON.stringify(product),
    });
    return;
   }
   //Update Customer
   const Customer = async (customer) => {
    const res = await fetch(`/api/customerdetails/${customer.customerId}`,{
    method: 'PUT',
    headers:{
      'Content-Type':'application/json',
    },
    body:JSON.stringify(customer),
    });
    return;
   }
   //Update Supplier
   const Supplier =async (supplier) => {
    const res = await fetch(`/api/supplierdetails/${supplier.supplierId}`,{
      method: 'PUT',
      headers:{
        'Content-Type':'application/json',
      },
      body:JSON.stringify(supplier),
    });
    return;
   }
  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout isLogin={true} />}>
        {/* <Route index element={<LoginPage />} /> */}
        <Route index element={<Dashbord />} />
        <Route path='/add-com' element={<AddNewCompany CompanySave={AddCompany} />} />
        <Route path='/add-Customer' element={<CustomerDetails CustomerSave={AddCustomer} />} />
        <Route path='/add-Supplier' element={<SupplierDetails SupplierSave={AddSupplier} />} />
        <Route path='/add-Update' element={<UpdateStock StockSave={AddStock} />} />
        <Route path='/add-Product' element={<AddNewProduct ProductSave={AddProduct} />} />
        <Route path='/logout' element={<LogOut/>}/>
        <Route path='/dashbord' element={<Dashbord/>}/>
        <Route path='/customer-Bill/:BillId' element={<CustomerBill CustomerBillSave={AddCustomerBill} ProductUpdate={Product} />} />
        <Route path='/Company-Data' element={<CompanyData />} />
        <Route path='/Product-Data' element={<ProductData />} />
        <Route path='/UpdateStock-Data' element={<UpdateStockData />} />
        <Route path='/CustomerDetails-Data' element={<CustomerDetailsData />} />
        <Route path='/SupplierDetails-Data' element={<SupplierDetailsData />} />
        <Route path='/CustomerBillDetails-Data' element={<CustomerBillDetailsData />} />
        <Route path='/Company-Details/:companyId' element={<CompanyDetails deleteCompany={deleteCompany} />} />
        <Route path='/edit-company/:companyId' element={<EditCompany CompanyUpdate={Company} />} />
        <Route path='/Product-Details/:productId' element={<ProductDetails deleteProduct={deleteProduct} />} />
        <Route path='/edit-product/:productId' element={<EditProduct ProductUpdate={Product} />} />
        <Route path='/Customer-Details/:customerId' element={<CustomerDetailsPage DeleteCustomer={DeleteCustomer} />} />
        <Route path='/edit-customer/:customerId' element={<EditCustomer CustomerUpdate={Customer} />} />
        <Route path='/Supplier-Details/:supplierId' element={<SupplierDetailsPage DeleteSupplier={DeleteSupplier} />} />
        <Route path='/edit-supplier/:supplierId' element={<EditSupplier SupplierUpdate={Supplier} />} />
        <Route path='/UpdateStock-Details/:stockId' element={<UpdateStockDetails deleteStock={deleteStock} />} />
        <Route path='/CustomerBill-Details/:customerbillId' element={<CustomerBillPage deleteCustomerBill={deleteCustomerBill} />} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    )
  );

  const router1 = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<LoginLayout isLogin={true} />}>
        <Route index element={<LoginPage />}/>
        <Route path='*' element={<LoginPage />}/>
      </Route>
    )
  );
  const name='Shankar'
  //alert('test');
  const Pname=  sessionStorage.getItem('User');
  return <RouterProvider router={Pname==null?router1:router}/>;
}

export default App