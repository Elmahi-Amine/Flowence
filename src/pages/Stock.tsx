
import LinearProgress from "@mui/material/LinearProgress";
import { styled } from "@mui/material/styles";
import {useNavigate}from "react-router-dom"
import InfoIcon from '@mui/icons-material/Info';
import {
  VictoryChart,
  VictoryBar,
  VictoryTheme,
  VictoryStack,
  VictoryAxis,
  VictoryTooltip,
  VictoryLegend,
} from "victory";
import { Box, IconButton } from "@mui/material";
import {  DarkModeContext } from "../contexts/DarkModeContext";
import { useContext } from "react";

type Product = {
  first: boolean;
  id: number;
  code: string;
  name: string;
  currentOldStock: number;
  currentNewStock: number;
  oldStock: number;
  newStock: number;
  image: string;
};

const products: Product[] = [
  { first: true, id: 1, code: "Uf001", name: "Toilet Paper", currentOldStock: 180, currentNewStock: 450, oldStock: 222, newStock: 500, image: "/images/products/toiletPaper.png" },
  { first: false, id: 2, code: "Uf002", name: "Soap", currentOldStock: 50, currentNewStock: 250, oldStock: 100, newStock: 300, image: "/images/products/soap.png" },
  { first: false, id: 3, code: "Uf003", name: "Shampoo", currentOldStock: 120, currentNewStock: 100, oldStock: 150, newStock: 400, image: "/images/products/shampoo.png" },
  { first: false, id: 4, code: "Uf004", name: "Conditioner", currentOldStock: 190, currentNewStock: 400, oldStock: 200, newStock: 450, image: "/images/products/conditioner.png" },
  { first: false, id: 5, code: "Uf005", name: "Toothpaste", currentOldStock: 90, currentNewStock: 300, oldStock: 180, newStock: 350, image: "/images/products/toothPaste.png" },
];

// Assign fixed colors to products
const productColors = [
  "#4F46E5", // Toilet Paper
  "#10B981", // Soap
  "#F59E0B", // Shampoo
  "#EF4444", // Conditioner
  "#8B5CF6", // Toothpaste
];


const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  flexGrow: 1,
  margin: "0 12px",
  [`& .MuiLinearProgress-bar`]: {
    borderRadius: 5,
  },
}));

export const Stock = () => {
    const darkModeContext = useContext(DarkModeContext);
  const navigate = useNavigate();
    if (!darkModeContext) {
      return null; // or render a fallback UI
    }

    const { isDarkMode } = darkModeContext;

  return (
    <div style={{flexGrow:1}}>
    <h3 style={{ marginBottom: "20px" }}>Product Stock</h3>
    <div style={{ width: "100%", marginTop:"10px",display: "flex", justifyContent: "center" }}>
      <Box sx={{height: "80vh", overflowY: "auto", width: "600px", padding: "20px",  borderRadius: "2px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)"}}>
        

        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {products.map((product) => (
            <li
              key={product.id}
              style={{
                width: "100%",
                padding: "16px",
                display: "flex",
                alignItems: "center",
                borderBottom: isDarkMode ? "1px solid #ddd" : "1px solid #eee",
                backgroundColor: isDarkMode ? "#333" : "#fff",
              }}
            >
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "8px",
                  objectFit: "cover",
                  marginRight: "16px",
                }}
              />

              {/* Product Info */}
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: "18px" }}>{product.name}</h3>

                {/* Old Stock */}
                <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
                  <span style={{ minWidth: "40px", fontSize: "14px", color: "#555" }}>Old</span>
                  <BorderLinearProgress
                    variant="determinate"
                    value={(product.currentOldStock / product.oldStock) * 100}
                    color="primary"
                  />
                  <span style={{ minWidth: "80px", textAlign: "right", fontSize: "14px" }}>
                    {product.currentOldStock}/{product.oldStock} pcs
                  </span>
                </div>

                {/* New Stock */}
                <div style={{ display: "flex", alignItems: "center", marginTop: "6px" }}>
                  <span style={{ minWidth: "40px", fontSize: "14px", color: "#555" }}>New</span>
                  <BorderLinearProgress
                    variant="determinate"
                    value={(product.currentNewStock / product.newStock) * 100}
                    color="secondary"
                  />
                  <span style={{ minWidth: "80px", textAlign: "right", fontSize: "14px" }}>
                    {product.currentNewStock}/{product.newStock} pcs
                  </span>
                </div>
              </div>

              {/*details Button */}

                <IconButton
                  onClick={() => {navigate(`/stock/${product.code}`)}}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    padding: "8px",
                  }}
                >
                  <InfoIcon />
                </IconButton>
            </li>
          ))}
        </ul>
      </Box>
      {/* Product Stock Overview */}
      <Box sx={{ height: "80vh",flexGrow: 1, padding: "20px",textAlign: "center", borderRadius: "2px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold mb-4">Product Stock Overview</h2>
  
          <VictoryChart
              theme={VictoryTheme.material}
              domainPadding={{ x: 60 }}
          >
              {/* Legend for products */}
              <VictoryLegend
              x={0}
              y={0}
              orientation="horizontal"
              gutter={20}
              itemsPerRow={3}

              style={{ labels: { fontSize: 12 } }}
              data={products.map((p, i) => ({
                  name: p.name,
                  symbol: { fill: productColors[i] },
              }))}
              />
  
              {/* X & Y Axes */}
              <VictoryAxis style={{ tickLabels: { fontSize: 12 } }} />
              <VictoryAxis dependentAxis tickFormat={(y) => `${y}`} />
  
              {/* OLD STOCK STACK */}
              <VictoryStack>
              {products.map((p, i) => (
                  <VictoryBar
                  key={`old-${p.id}`}
                  data={[{ x: "Starting", y: p.oldStock, label: `${p.name}: ${p.oldStock}` }]}
                  style={{ data: { fill: productColors[i], width: 30 } }}
                  labelComponent={<VictoryTooltip />}
                  />
              ))}
              </VictoryStack>
  
              {/* CURRENT OLD STOCK STACK */}
              <VictoryStack>
              {products.map((p, i) => (
                  <VictoryBar
                  key={`current-old-${p.id}`}
                  data={[{ x: "Current", y: p.currentOldStock, label: `${p.name}: ${p.currentOldStock}` }]}
                  style={{ data: { fill: productColors[i], width: 30 } }}
                  labelComponent={<VictoryTooltip />}
                  />
              ))}
              </VictoryStack>
  
              {/* NEW STOCK STACK */}
              <VictoryStack>
              {products.map((p, i) => (
                  <VictoryBar
                  key={`new-${p.id}`}
                  data={[{ x: "New", y: p.newStock, label: `${p.name}: ${p.newStock}` }]}
                  style={{ data: { fill: productColors[i], width: 30 } }}
                  labelComponent={<VictoryTooltip />}
                  />
              ))}
              </VictoryStack>
          </VictoryChart>
        </div>
      </Box>
    </div>
    </div>
  );
};
