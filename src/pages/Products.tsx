import {
  Card,
  CardContent,
  CardMedia,

  Typography,
  Divider
} from "@mui/material";
import {Grid} from "@mui/material";
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';

import IconButton from '@mui/material/IconButton';
import TuneIcon from '@mui/icons-material/Tune';
import SearchIcon from '@mui/icons-material/Search';
import FilterListAltIcon from '@mui/icons-material/FilterListAlt';
const products = [
{id : 1,sku:"Ufe22",name:"Toilet Paper",description:"Soft and absorbent toilet paper", mark:"dalaa",image:"/images/products/toiletPaper.png"},
{id : 2,sku:"Ufe23",name:"Soap",description:"Gentle cleansing soap", mark:"dalaa",image:"/images/products/soap.png"},
{id : 3,sku:"Ufe24",name:"Shampoo",description:"Nourishing shampoo for all hair types", mark:"dalaa",image:"/images/products/shampoo.png"},
{id : 4,sku:"Ufe25",name:"Conditioner",description:"Hydrating conditioner for smooth hair", mark:"dalaa",image:"/images/products/conditioner.png"},
{id : 5,sku:"Ufe26",name:"Toothpaste",description:"Fluoride toothpaste for strong teeth", mark:"dalaa",image:"/images/products/toothPaste.png"},
]
const Products = () => {
    return (
        <div style={{maxWidth: "900px", display:"flex", textAlign:"center",flexDirection:"column", margin:"0 auto"}}>
            <Paper
            component="form"
            sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: "100%"}}
            >
                <IconButton sx={{ p: '10px' }} aria-label="search parameter">
                    <TuneIcon />
                </IconButton>
                <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Search Product"
                    inputProps={{ 'aria-label': 'search product' }}
                />
                <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
                    <SearchIcon />
                </IconButton>
                <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
                <IconButton color="primary" sx={{ p: '10px' }} aria-label="filter">
                    <FilterListAltIcon />
                </IconButton>
            </Paper>
            {products.map((product)=> (
                <Card
                    sx={{
                        flexGrow: 1,
                        display: "flex",
                        width: "100%",
                        minWidth: 400,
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
                        {product.name }{' :'} 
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
            ))}
        </div>
    );
}
export default Products;