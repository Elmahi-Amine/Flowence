import React, { useState } from "react";
import { Box } from "@mui/material";
import Draggable from "react-draggable";
import Layout from "../components/layout/Layout";

type InvoiceElement = {
  id: string;
  text: string;
  x: number;
  y: number;
};

const initialElements: InvoiceElement[] = [
  { id: "invoiceNumber", text: "Invoice #0001", x: 50, y: 50 },
  { id: "date", text: "Date: 2025-08-25", x: 50, y: 100 },
  { id: "customer", text: "Customer Name", x: 50, y: 150 },
  { id: "total", text: "Total: $0.00", x: 50, y: 200 },
];

const InvoiceEditor: React.FC = () => {
  const [elements, setElements] = useState(initialElements);

  const handleDragStop = (id: string, x: number, y: number) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, x, y } : el))
    );
  };

  const handleTextChange = (id: string, newText: string) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, text: newText } : el))
    );
  };

  return (
    <Layout title="Invoice Editor" description="Edit your invoices">
        <Box
        sx={{
            width: "794px", // A4 width at 96 DPI
            height: "1123px", // A4 height
            backgroundColor: "white",
            boxShadow: 3,
            position: "relative", // allows absolute children
            overflow: "hidden",
            margin: "auto",
        }}
        >
        {elements.map((el) => (
            <Draggable
            key={el.id}
            defaultPosition={{ x: el.x, y: el.y }}
            onStop={(_, data) => handleDragStop(el.id, data.x, data.y)}
            >
            <div
                contentEditable
                suppressContentEditableWarning
                style={{
                position: "absolute",
                cursor: "move",
                padding: "2px 4px",
                border: "1px dashed transparent",
                fontSize: "14px",
                minWidth: "50px",
                userSelect: "text",
                }}
                onBlur={(e) => handleTextChange(el.id, e.currentTarget.textContent || "")}
            >
                {el.text}
            </div>
            </Draggable>
        ))}
        </Box>
    </Layout>
  );
};

export default InvoiceEditor;
