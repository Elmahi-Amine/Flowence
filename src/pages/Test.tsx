import React, { useState } from "react";
import {
  Box,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Divider,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { useParams } from "react-router-dom";

const product = {
  id: 1,
  sku: "Uf001",
  name: "Toilet Paper",
  description: "x9 toilet paper rolls , thick with soft texture",
  mark: "Dalaa",
  image: "/images/products/toiletPaper.png",
};

type StockMovement = {
  id: number;
  date: String;
  type: "PURCHASE" | "SALE" | "RETURN" | "EDIT";
  quantity: number;
  businessPartner: String;
  document?: String;
};
const rows: StockMovement[] = [
  { id: 1, date: "2023-10-01", type: "PURCHASE", quantity: 100, businessPartner: "Supplier A", document: "invoice-23-10-01.pdf" },
  { id: 2, date: "2023-10-05", type: "SALE", quantity: 50, businessPartner: "Custumer 0", document: "mreport-23-10-05.pdf" },
  { id: 3, date: "2023-10-10", type: "PURCHASE", quantity: 200, businessPartner: "Supplier C", document: "invoice-23-10-10.pdf" },
  { id: 4, date: "2023-10-15", type: "SALE", quantity: 80, businessPartner: "Customer 0", document: "mreport-23-10-15.pdf" },
];

const columns: GridColDef[] = [
  { field: "id", headerName: "ID" },
  { field: "date", headerName: "Date", width: 150 },
  { field: "type", headerName: "Type", width: 150 },
  { field: "quantity", headerName: "Quantity", width: 120 },
  { field: "businessPartner", headerName: "BusinessPartner", width: 150 },
  { field: "document", headerName: "Document", width: 200 },
];

const paginationModel = { page: 0, pageSize: 5 };

const ProductStockDetails = () => {
  const { sku } = useParams<{ sku: string }>();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [formData, setFormData] = useState({ id: "", sku: "", name: "", description: "", mark: "" });
  const [dirty, setDirty] = useState(false);

  const handleOpen = (editMode = false) => {
    if (editMode) {
      setFormData({
        id: String(product.id),
        sku: product.sku,
        name: product.name,
        description: product.description,
        mark: product.mark,
      });
    } else {
      setFormData({ id: "", sku: "", name: "", description: "", mark: "" });
    }
    setDialogOpen(true);
    setDirty(false);
  };

  const handleClose = () => {
    if (dirty) setConfirmExit(true);
    else setDialogOpen(false);
  };

  const handleConfirmExit = () => {
    setConfirmExit(false);
    setDialogOpen(false);
    setDirty(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setDirty(true);
  };

  const handleSubmit = () => {
    console.log("Submitted product:", formData);
    setDialogOpen(false);
    setDirty(false);
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Product</h2>

      {/* Buttons */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 3 }}>
        <Button variant="contained" color="primary" onClick={() => handleOpen(true)}>
          Edit Product
        </Button>
        <Button variant="outlined" color="success" onClick={() => handleOpen(false)}>
          New Product
        </Button>
      </Box>

      {/* Product Card */}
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
        <CardMedia
          component="img"
          sx={{ width: 200, objectFit: "contain", borderRadius: 2, bgcolor: "#f5f5f5" }}
          image={product.image}
          alt={product.name}
        />

        <CardContent sx={{ flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            Product Details
          </Typography>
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
      </Card>

      <h2 style={{ marginBottom: "20px" }}>Product Stock Records</h2>
      <Box sx={{ flexGrow: 1, marginRight: 2 }}>
        <Paper sx={{ height: 400, width: "100%" }}>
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

      {/* Product Form Dialog */}
      <Dialog open={dialogOpen} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {formData.id ? "Edit Product" : "New Product"}
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <TextField label="ID" name="id" value={formData.id} onChange={handleChange} fullWidth sx={{ mb: 2 }} />
          <TextField label="SKU" name="sku" value={formData.sku} onChange={handleChange} fullWidth sx={{ mb: 2 }} />
          <TextField label="Name" name="name" value={formData.name} onChange={handleChange} fullWidth sx={{ mb: 2 }} />
          <TextField label="Mark" name="mark" value={formData.mark} onChange={handleChange} fullWidth sx={{ mb: 2 }} />
          <TextField label="Description" name="description" value={formData.description} onChange={handleChange} fullWidth multiline rows={3} />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} color="primary">Save</Button>
        </DialogActions>
      </Dialog>

      {/* Confirm Exit Dialog */}
      <Dialog open={confirmExit} onClose={() => setConfirmExit(false)}>
        <DialogTitle>Unsaved Changes</DialogTitle>
        <DialogContent>
          <Typography>You have unsaved changes. Do you really want to exit?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmExit(false)}>Stay</Button>
          <Button color="error" onClick={handleConfirmExit}>Exit Without Saving</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ProductStockDetails;
