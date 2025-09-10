import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Divider,
  Paper,
  InputBase,
  IconButton,
  Collapse,
  Grid,
  Fab,
} from "@mui/material";
import TuneIcon from "@mui/icons-material/Tune";
import SearchIcon from "@mui/icons-material/Search";
import FilterListAltIcon from "@mui/icons-material/FilterListAlt";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from '@mui/icons-material/Add';
interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  mark: string;
  image: string;
}

const products: Product[] = [
  { id: 1, sku: "Ufe22", name: "Toilet Paper", description: "Soft and absorbent toilet paper", mark: "dalaa", image: "/images/products/toiletPaper.png" },
  { id: 2, sku: "Ufe23", name: "Soap", description: "Gentle cleansing soap", mark: "dalaa", image: "/images/products/soap.png" },
  { id: 3, sku: "Ufe24", name: "Shampoo", description: "Nourishing shampoo for all hair types", mark: "dalaa", image: "/images/products/shampoo.png" },
  { id: 4, sku: "Ufe25", name: "Conditioner", description: "Hydrating conditioner for smooth hair", mark: "dalaa", image: "/images/products/conditioner.png" },
  { id: 5, sku: "Ufe26", name: "Toothpaste", description: "Fluoride toothpaste for strong teeth", mark: "dalaa", image: "/images/products/toothPaste.png" },
];

const Products: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggleExpand = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        width: "100%",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Search Bar */}
      <Paper
        component="form"
        sx={{ p: "2px 4px", display: "flex", alignItems: "center", width: "900px", mb: 2 }}
      >
        <IconButton sx={{ p: "10px" }} aria-label="search parameter"><TuneIcon /></IconButton>
        <InputBase sx={{ ml: 1, flex: 1 }} placeholder="Search Product" inputProps={{ "aria-label": "search product" }} />
        <IconButton type="button" sx={{ p: "10px" }} aria-label="search"><SearchIcon /></IconButton>
        <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
        <IconButton color="primary" sx={{ p: "10px" }} aria-label="filter"><FilterListAltIcon /></IconButton>
      </Paper>

      {/* Product Cards */}
      {products.map((product) => {
        const isExpanded = !!expanded[product.id];

        return (
          <Card
            key={product.id}
            sx={{
              width: "100%",
              minWidth: 600,
              borderRadius: 3,
              boxShadow: 3,
              mb: 2,
              p: 1.5,
              display: "flex",
              textAlign: "left",
              flexDirection: "row",
            }}
          >
            {/* Left: Image */}
            <CardMedia
              component="img"
              image={product.image}
              alt={product.name}
              sx={{
                width: isExpanded ? 150 : 45,
                height: "auto",
                borderRadius: 2,
                bgcolor: "#f5f5f5",
                objectFit: "contain",
                flexShrink: 0,
              }}
            />

            {/* Right: Details */}
            <div style={{ flex: 1, marginLeft: "16px" }}>
              {/* Title Row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",margin:"auto" }}>
                <Typography variant="h6">{product.name}</Typography>
                <div>
                  <IconButton color="primary" size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => toggleExpand(product.id)}>
                    {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                  </IconButton>
                </div>
              </div>

              {/* Collapsible Details */}
              <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                <CardContent sx={{ pl: 0 }}>
                  <Divider sx={{ mb: 2 }} />

                  <Grid container spacing={1}>
                    <Grid size={4}><Typography color="text.secondary" fontWeight={600}>ID</Typography></Grid>
                    <Grid size={8}><Typography>{product.id}</Typography></Grid>

                    <Grid size={4}><Typography color="text.secondary" fontWeight={600}>SKU</Typography></Grid>
                    <Grid size={8}><Typography>{product.sku}</Typography></Grid>

                    <Grid size={4}><Typography color="text.secondary" fontWeight={600}>Name</Typography></Grid>
                    <Grid size={8}><Typography>{product.name}</Typography></Grid>

                    <Grid size={4}><Typography color="text.secondary" fontWeight={600}>Mark</Typography></Grid>
                    <Grid size={8}><Typography>{product.mark}</Typography></Grid>

                    <Grid size={4}><Typography color="text.secondary" fontWeight={600}>Description</Typography></Grid>
                    <Grid size={8}><Typography>{product.description}</Typography></Grid>
                  </Grid>
                </CardContent>
              </Collapse>
            </div>
          </Card>
        );
        })}
        <Fab
        color="secondary"
        aria-label="add"
        sx={{
            position: "fixed",      // Makes it float
            bottom: 24,            // Distance from the bottom
            right: 24,             // Distance from the right
            boxShadow: 4,          // Adds shadow
            zIndex: 1500,          // Stays above other content
        }}
        onClick={() => alert("Add button clicked!")}
        >
        <AddIcon />
        </Fab>
    </div>
  );
};

export default Products;
