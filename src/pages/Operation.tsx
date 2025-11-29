import { useParams } from "react-router-dom";
import { Box,Paper} from "@mui/material";
import { DataGrid,type GridColDef } from "@mui/x-data-grid";

type ProductLine = {
    id : number,
    sku : string,
    name : string,
    quantity : number,
    price : number,
    taxes : number,
    discounts : number
}
const ProductLines : ProductLine[] = [
    {
        id : 1,
        sku : "2U0002",
        name : "saop",
        quantity : 222,
        price : 12.90,
        taxes : 2.8,
        discounts : 2
    },
    {
        id : 2,
        sku : "2U0004",
        name : "paper",
        quantity : 242,
        price : 14,
        taxes : 4,
        discounts : 2
    },
    {
        id : 3,
        sku : "2U0007",
        name : "champoo",
        quantity : 400,
        price : 10.90,
        taxes : 2,
        discounts : 1
    },

];


const linesColumns: GridColDef[] = [
    { field: 'id', headerName: 'ID' },
    { field: 'sku', headerName: 'SKU'},
    { field:'name', headerName:'Name'},  
    { field:'quantity', headerName: 'Quantity'},
    { field:'price',headerName:'Price'},
    { field: 'taxes', headerName: 'Taxes' },
    { field: 'discounts', headerName: 'Discounts'},
];

const paginationModel = { page: 0, pageSize: 5 };


const Operation = () => {
  const {id} = useParams<{id:string}>();
  if (!id){
    return ;
  }
  return (
    <>
      <Box sx={{ flexGrow: 1, marginRight: 2 }}>
          <Paper sx={{ height: 400, width: '100%' }}>
              <DataGrid
                  rows={ProductLines}
                  columns={linesColumns}
                  initialState={{ pagination: { paginationModel } }}
                  pageSizeOptions={[5, 10]}
                  checkboxSelection
                  sx={{ border: 0,width:"100%" ,c:"purple" }}
              />
          </Paper>
      </Box>
    </>
  );
}
export default Operation;