import {
  VictoryChart,
  VictoryBar,
  VictoryTheme,
  VictoryStack,
  VictoryAxis,
  VictoryTooltip,
  VictoryLegend,
} from "victory";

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

export default function ProductStockChart() {
    return (
        <div style={{ width: "100%" }}>
        <div className="p-4 bg-white shadow rounded">
        <h2 className="text-lg font-semibold mb-4">Product Stock Overview</h2>

        <VictoryChart
            theme={VictoryTheme.material}
            domainPadding={{ x: 60 }}
        >
            {/* Legend for products */}
            <VictoryLegend
            x={100}
            y={-10}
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
        </div>
    );
}
