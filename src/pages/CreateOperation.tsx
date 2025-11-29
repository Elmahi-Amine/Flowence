import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ArrowBack, ArrowForward, Send, FilterAlt } from '@mui/icons-material';
import { OperationTypes, type Operation, type OperationType } from '../types/Operation';

const productsData = [
  { id: 1, sku: "Ufe22", name: "Toilet Paper", description: "Soft and absorbent toilet paper", mark: "dalaa", image: "/images/products/toiletPaper.png" },
  { id: 2, sku: "Ufe23", name: "Soap", description: "Gentle cleansing soap", mark: "dalaa", image: "/images/products/soap.png" },
  { id: 3, sku: "Ufe24", name: "Shampoo", description: "Nourishing shampoo for all hair types", mark: "dalaa", image: "/images/products/shampoo.png" },
  { id: 4, sku: "Ufe25", name: "Conditioner", description: "Hydrating conditioner for smooth hair", mark: "dalaa", image: "/images/products/conditioner.png" },
  { id: 5, sku: "Ufe26", name: "Toothpaste", description: "Fluoride toothpaste for strong teeth", mark: "dalaa", image: "/images/products/toothPaste.png" },
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);
  const [operation, setOperation] = React.useState<Operation>({
    id: 0,
    name: "",
    description: "",
    partner: "",
    date: new Date().toISOString().split("T")[0],
    type: OperationTypes.PURCHASE,
    documentPath: ""
  });

  const [selectedProducts, setSelectedProducts] = React.useState<any[]>([]);
  const [search, setSearch] = React.useState("");

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const handleAddRemoveProduct = (product: any) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== product.id));
    } else {
      setSelectedProducts([
        ...selectedProducts,
        { ...product, price: 0, quantity: 1, unit: "pcs", tax: 0, discount: 0 }
      ]);
    }
  };

  const handleSearch = () => {
    console.log("Search query:", search);
  };

  const handleSearchParams = () => {
    console.log("Search params button clicked, query:", search);
  };

  const isSelected = (id: number) => selectedProducts.some(p => p.id === id);

  const handlePrev = () => setValue((prev) => Math.max(prev - 1, 0));
  const handleNext = () => setValue((prev) => Math.min(prev + 1, 2));
  const handleSubmit = () => {
    console.log("Submitting operation:", operation);
    console.log("Selected products:", selectedProducts);
  };

  return (
    <Box sx={{flexGrow:1, minHeight:500, boxShadow: 6, borderRadius: 1}} >
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Operation informations" {...a11yProps(0)} />
          <Tab label="Products" {...a11yProps(1)} />
          <Tab label="Product Lines" {...a11yProps(2)} />
        </Tabs>
      </Box>

      {/* TAB 0: Operation info */}
      <CustomTabPanel value={value} index={0}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Operation Name"
            value={operation.name}
            onChange={(e) => setOperation({ ...operation, name: e.target.value })}
          />
          <TextField
            label="Partner"
            value={operation.partner}
            onChange={(e) => setOperation({ ...operation, partner: e.target.value })}
          />
          <TextField
            label="Date"
            type="date"
            value={operation.date}
            onChange={(e) => setOperation({ ...operation, date: e.target.value })}
          />
          <TextField
            label="Description"
            multiline
            rows={3}
            value={operation.description}
            onChange={(e) => setOperation({ ...operation, description: e.target.value })}
          />
          <TextField
            select
            label="Operation Type"
            value={operation.type}
            onChange={(e) => setOperation({ ...operation, type: e.target.value as OperationType })}
          >
            {Object.values(OperationTypes).map((t) => (
              <MenuItem key={t} value={t}>{t}</MenuItem>
            ))}
          </TextField>
        </Box>

        {/* Navigation */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext}>
            Next
          </Button>
        </Box>
      </CustomTabPanel>

      {/* TAB 1: Products */}
      <CustomTabPanel value={value} index={1}>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <TextField
            size="small"
            label="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="outlined" onClick={handleSearch}>Search</Button>
          <Button variant="outlined" startIcon={<FilterAlt />} onClick={handleSearchParams}>
            Params
          </Button>
        </Stack>
        <Grid container spacing={2}>
          {productsData.map((product) => {
            const selected = isSelected(product.id);
            return (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ position: "relative" }}>
                  {selected && (
                    <Chip
                      label="Selected"
                      color="success"
                      size="small"
                      sx={{ position: "absolute", top: 8, right: 8 }}
                    />
                  )}
                  <CardMedia component="img" height="120" image={product.image} alt={product.name} />
                  <CardContent>
                    <Typography variant="h6">{product.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {product.description}
                    </Typography>
                    <Button
                      variant={selected ? "outlined" : "contained"}
                      color={selected ? "error" : "primary"}
                      size="small"
                      sx={{ mt: 1 }}
                      onClick={() => handleAddRemoveProduct(product)}
                    >
                      {selected ? "Remove" : "Add"}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Navigation */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          <Button startIcon={<ArrowBack />} onClick={handlePrev}>Previous</Button>
          <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext}>
            Next
          </Button>
        </Box>
      </CustomTabPanel>

      {/* TAB 2: Product Lines */}
      <CustomTabPanel value={value} index={2}>
        {selectedProducts.length === 0 ? (
          <Typography>No products selected.</Typography>
        ) : (
          <Stack spacing={2}>
            {selectedProducts.map((p) => (
              <Box key={p.id} sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Typography sx={{ minWidth: 120 }}>{p.name}</Typography>
                <TextField
                  label="Price"
                  type="number"
                  size="small"
                  value={p.price}
                  onChange={(e) =>
                    setSelectedProducts(prev =>
                      prev.map(item =>
                        item.id === p.id ? { ...item, price: parseFloat(e.target.value) || 0 } : item
                      )
                    )
                  }
                />
                <TextField
                  label="Qty"
                  type="number"
                  size="small"
                  value={p.quantity}
                  onChange={(e) =>
                    setSelectedProducts(prev =>
                      prev.map(item =>
                        item.id === p.id ? { ...item, quantity: parseInt(e.target.value) || 0 } : item
                      )
                    )
                  }
                />
                <TextField
                  label="Unit"
                  size="small"
                  value={p.unit}
                  onChange={(e) =>
                    setSelectedProducts(prev =>
                      prev.map(item =>
                        item.id === p.id ? { ...item, unit: e.target.value } : item
                      )
                    )
                  }
                />
                <TextField
                  label="Tax %"
                  type="number"
                  size="small"
                  value={p.tax}
                  onChange={(e) =>
                    setSelectedProducts(prev =>
                      prev.map(item =>
                        item.id === p.id ? { ...item, tax: parseFloat(e.target.value) || 0 } : item
                      )
                    )
                  }
                />
                <TextField
                  label="Discount %"
                  type="number"
                  size="small"
                  value={p.discount}
                  onChange={(e) =>
                    setSelectedProducts(prev =>
                      prev.map(item =>
                        item.id === p.id ? { ...item, discount: parseFloat(e.target.value) || 0 } : item
                      )
                    )
                  }
                />
              </Box>
            ))}
          </Stack>
        )}

        {/* Navigation */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          <Button startIcon={<ArrowBack />} onClick={handlePrev}>Previous</Button>
          <Button variant="contained" color="success" endIcon={<Send />} onClick={handleSubmit}>
            Submit
          </Button>
        </Box>
      </CustomTabPanel>
    </Box>
  );
}
