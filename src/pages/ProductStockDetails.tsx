import { Box, Paper } from "@mui/material";
import {useParams} from "react-router-dom";
import { DataGrid,type GridColDef } from '@mui/x-data-grid';

import {
  Card,
  CardContent,
  CardMedia,

  Typography,
  Divider
} from "@mui/material";
import {Grid} from "@mui/material";

const productb = {
    first: true, id: 1, code: "Uf001", name: "Toilet Paper", currentOldStock: 180, currentNewStock: 450, oldStock: 222, newStock: 500, image: "/images/products/toiletPaper.png"
}
const product={
    id:1,sku:"Uf001",name:"Toilet Paper",description:"x9 toilet paper rolls , thick with soft texture",mark:"Dalaa",image:"/images/products/toiletPaper.png"
}

type StockMovement ={
    id:number,
    date: String,
    type:"PURCHASE"|"SALE"|"RETURN"|"EDIT",
    quantity:number,
    businessPartner:String,
    document?:String
}
const rows :StockMovement[] = [
    { id: 1, date: "2023-10-01", type: "PURCHASE", quantity: 100,businessPartner: "Supplier A", document:"invoice-23-10-01.pdf" },
    { id: 2, date: "2023-10-05", type: "SALE", quantity: 50, businessPartner: "Custumer 0", document:"mreport-23-10-05.pdf" },
    { id: 3, date: "2023-10-10", type: "PURCHASE", quantity: 200, businessPartner: "Supplier C", document:"invoice-23-10-10.pdf" },
    { id: 4, date: "2023-10-15", type: "SALE", quantity: 80, businessPartner: "Customer 0", document:"mreport-23-10-15.pdf" },
];

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID' },
  { field: 'date', headerName: 'Date', width: 150 },
  { field: 'type', headerName: 'Type', width: 150 },
  {
    field: 'quantity',
    headerName: 'Quantity',
    width: 120,
  },
  {field:'businessPartner',headerName:'BusinessPartner',width:150},

  {field:'document',headerName:'Document',width:200}

//   {
//     field: 'fullName',
//     headerName: 'Full name',
//     description: 'This column has a value getter and is not sortable.',
//     sortable: false,
//     width: 160,
//     valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
//   },
];



const paginationModel = { page: 0, pageSize: 5 };

const ProductStockDetails = () => {
    const { sku } = useParams<{ sku: string }>();
    console.log(`sku of product requested : ${sku}`);
    console.log(product);
    return (
        <div>
            <h2 style={{marginBottom:"20px"}}>Product</h2>
                <Card
                sx={{
                    display: "flex",
                    maxWidth: 700,
                    p: 2,
                    borderRadius: 3,
                    boxShadow: 3,
                    margin: "20px auto",
                }}
                >
                {/* Product Image */}
                <CardMedia
                    component="img"
                    sx={{
                    width: 200,
                    height: 'auto',
                    objectFit: "contain",
                    borderRadius: 2,
                    bgcolor: "#f5f5f5",
                    }}
                    image={product.image}
                    alt={product.name}
                />

                {/* Product Details */}
                <CardContent sx={{ flex: 1 }}>
                    <Typography variant="h6" gutterBottom>
                    Product Details
                    </Typography>
                    <Divider sx={{ mb: 2 }} />

                    <Grid container spacing={1}>
                    {/* ID */}
                    <Grid  size={4}>
                        <Typography color="text.secondary" fontWeight={600}>
                        ID
                        </Typography>
                    </Grid>
                    <Grid size={8}>
                        <Typography>{product.id}</Typography>
                    </Grid>

                    {/* SKU */}
                    <Grid  size={4}>
                        <Typography color="text.secondary" fontWeight={600}>
                        SKU
                        </Typography>
                    </Grid>
                    <Grid  size={8}>
                        <Typography>{product.sku}</Typography>
                    </Grid>

                    {/* Name */}
                    <Grid  size={4}>
                        <Typography color="text.secondary" fontWeight={600}>
                        Name
                        </Typography>
                    </Grid>
                    <Grid size={8}>
                        <Typography>{product.name}</Typography>
                    </Grid>

                    {/* Mark */}
                    <Grid size={4}>
                        <Typography color="text.secondary" fontWeight={600}>
                        Mark
                        </Typography>
                    </Grid>
                    <Grid size={8}>
                        <Typography>{product.mark}</Typography>
                    </Grid>

                    {/* Description */}
                    <Grid size={4}>
                        <Typography color="text.secondary" fontWeight={600}>
                        Description
                        </Typography>
                    </Grid>
                    <Grid  size={8}>
                        <Typography>{product.description}</Typography>
                    </Grid>
                    </Grid>
                </CardContent>
                </Card>
            

            <h2 style={{ marginBottom: "20px" }}>Product Stock Records</h2>
            {/* Add your detailed stock information here */}
            <div style={{ textAlign:"center", alignItems: "center", marginBottom: "20px" }}>
                <Box sx={{ flexGrow: 1, marginRight: 2 }}>
                    <Paper sx={{ height: 400, width: '100%' }}>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            initialState={{ pagination: { paginationModel } }}
                            pageSizeOptions={[5, 10]}
                            checkboxSelection
                            sx={{ border: 0 }}
                        />
                    </Paper>
                </Box>
            </div>
        </div>
    );
};
export default ProductStockDetails;