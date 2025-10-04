import * as React from 'react';
import Box from '@mui/material/Box';

import { DataGrid } from '@mui/x-data-grid';



const columns = [
   
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'ProductName',
    headerName: 'Product Name',
    width: 200,
    editable: true,
  },
 
  {
    field: 'Quantity',
    headerName: 'Quantity',
    width: 150,
    editable: true,
  },
  {
    field: 'price',
    headerName: 'Price',
    width: 150,
    editable: true,
  },
  {
    field: 'Total',
    headerName: 'Total',
    sortable: false,
    width: 150
  },
];



      const DataGridDemo =({rows}) => {  


    
         

  return (
    <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5]}
        checkboxSelection
     
      />
 
    </Box>
  );
}


export default DataGridDemo;

