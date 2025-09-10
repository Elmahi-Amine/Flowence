import {useParams} from 'react-router-dom';
import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Container,
  Typography,
  Paper,
} from '@mui/material';

// 1. Define the data structure
interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  mark: string;
  image: string;
}

// 2. Create the Form Component
const ProductForm: React.FC = () => {
  const { sku } = useParams<{ sku: string | "new" }>();
  const isNew = sku === "new";

  const [product, setProduct] = useState<Product>({
    id: Math.floor(Math.random() * 1000), // Example: auto-generate or fetch ID
    sku: isNew ? sku : "",
    name: '',
    description: '',
    mark: '',
    image: '',
  });

  // A single handler to update the state for any text field
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
  };

  // Handle the form submission
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent the default browser page reload
    console.log('Form Submitted:', product);
    // Here you would typically send the data to an API
    // alert('Product data logged to the console!');
  };
  return (<>
    <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
            Product Details
        </Typography>
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2, // Adds space between form fields
            }}
            noValidate
            autoComplete="off"
        >
            {/* --- Form Fields --- */}
            <TextField
            label="Product ID"
            name="id"
            value={product.id}
            fullWidth
            disabled // ID is usually not user-editable
            variant="outlined"
            />
            <TextField
            label="SKU (Stock Keeping Unit)"
            name="sku"
            value={product.sku}
            onChange={handleChange}
            fullWidth
            required
            variant="outlined"
            helperText="A unique identifier for the product (e.g., ABC-1234)."
            />
            <TextField
            label="Product Name"
            name="name"
            value={product.name}
            onChange={handleChange}
            fullWidth
            required
            variant="outlined"
            />
            <TextField
            label="Mark / Brand"
            name="mark"
            value={product.mark}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            />
            <TextField
            label="Description"
            name="description"
            value={product.description}
            onChange={handleChange}
            fullWidth
            multiline
            rows={4} // Makes the description field larger
            variant="outlined"
            />
            <TextField
            label="Image URL"
            name="image"
            type="url"
            value={product.image}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            helperText="Provide a direct link to the product image."
            />
            
            {/* --- Submit Button --- */}
            <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 2 }} // Add some margin top for spacing
            >
            Submit Product
            </Button>
        </Box>
        </Paper>
    </Container>
  </>);

};

export default ProductForm;