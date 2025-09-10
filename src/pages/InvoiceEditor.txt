import React, { useState, useEffect, useRef } from "react";
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, TextField, Button,
  Menu, MenuItem, IconButton,
  List, ListItem, ListItemButton, ListItemText, Card, CardContent, Fab, Collapse
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from '@mui/material/useMediaQuery';
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

import Draggable from "react-draggable";
import Layout from "../components/layout/Layout";
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { SketchPicker } from 'react-color';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider, DatePicker, TimePicker } from '@mui/x-date-pickers';
import dayjs, { Dayjs } from 'dayjs';

// Add new types
type ElementStyle = {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  color?: string;
};

type InvoiceElement = {
  id: string;
  text: string;
  x: number;
  y: number;
  style?: ElementStyle;
  locked?: boolean;
};

type Product = {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  price: number;
};

type EditDialogData = {
  type: 'company' | 'buyer' | 'invoice' | 'date';
  fields: {
    [key: string]: string | Dayjs;
  };
};

// include productsTable as an element so it can be selected/locked/moved as a unit
const initialElements: InvoiceElement[] = [
  { id: "companyName", text: "Your Company Name", x: 50, y: 50 },
  { id: "companyId", text: "Company ID: 123456", x: 50, y: 80 },
  { id: "invoiceNumber", text: "Invoice #0001", x: 500, y: 50 },
  { id: "date", text: "Date: 2025-08-26", x: 500, y: 80 },

  { id: "sellerTitle", text: "From:", x: 50, y: 150 },
  { id: "sellerName", text: "Seller Name", x: 50, y: 180 },
  { id: "sellerId", text: "Seller ID: SEL001", x: 50, y: 210 },

  { id: "buyerTitle", text: "Bill To:", x: 400, y: 150 },
  { id: "buyerName", text: "Buyer Name", x: 400, y: 180 },
  { id: "buyerId", text: "Buyer ID: BUY001", x: 400, y: 210 },

  { id: "productsTable", text: "Products Table", x: 50, y: 300, locked: false },

  { id: "subtotal", text: "Subtotal: $0.00", x: 500, y: 800 },
  { id: "tax", text: "Tax (20%): $0.00", x: 500, y: 830 },
  { id: "total", text: "Total TTC: $0.00", x: 500, y: 860 },

  { id: "notes", text: "Notes: Enter any additional information here...", x: 50, y: 900 },
];

const initialProducts: Product[] = [
  { id: "1", description: "Product 1", quantity: 1, unit: "pcs", price: 100 },
];

// --- Styles available for the table (titles now, images later) ---
const tableStyles: Record<string, {
  header?: React.CSSProperties;
  cell?: React.CSSProperties;
  container?: React.CSSProperties;
  displayName: string;
}> = {
  purpleWhite: {
    displayName: "Purple - White",
    container: { backgroundColor: "#fff" },
    header: { backgroundColor: "#8e24aa", color: "#fff", fontWeight: 600 },
    cell: { backgroundColor: "#f8f0fb", color: "#4a148c" },
  },
  darkBlue: {
    displayName: "Dark Blue",
    container: { backgroundColor: "#fff" },
    header: { backgroundColor: "#0d47a1", color: "#fff", fontWeight: 600 },
    cell: { backgroundColor: "#e3f2fd", color: "#0d47a1" },
  },
  minimalGray: {
    displayName: "Minimal Gray",
    container: { backgroundColor: "#fff" },
    header: { backgroundColor: "#f5f5f5", color: "#333", fontWeight: 600, borderBottom: "1px solid #e0e0e0" },
    cell: { backgroundColor: "#fff", color: "#333" },
  },
  greenLight: {
    displayName: "Green - Light",
    container: { backgroundColor: "#fff" },
    header: { backgroundColor: "#388e3c", color: "#fff", fontWeight: 600 },
    cell: { backgroundColor: "#e8f5e9", color: "#1b5e20" },
  },
};

const SIDEBAR_WIDTH = 200;

// --- Resize helpers ---
type ResizeDir = 'e' | 's' | 'se';
type ResizeState = {
  id: string;
  dir: ResizeDir;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
} | null;

const MIN_TABLE_WIDTH = 300;
const HEADER_HEIGHT = 56;   // approx MUI table head height
const ROW_HEIGHT = 40;      // approx row height
const CONTROLS_HEIGHT = 40; // "Add Product" row

const InvoiceEditor: React.FC = () => {
  const [elements, setElements] = useState<InvoiceElement[]>(initialElements);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentElement, setCurrentElement] = useState<InvoiceElement | null>(null);
  const [colorPicker, setColorPicker] = useState<{ open: boolean; elementId: string } | null>(null);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; elementId: string } | null>(null);
  const [editDialogData, setEditDialogData] = useState<EditDialogData | null>(null);
  const [dateTime, setDateTime] = useState({ date: dayjs(), time: dayjs() });
  const [isShiftPressed, setIsShiftPressed] = useState(false);
  const [isCtrlPressed, setIsCtrlPressed] = useState(false);
  // Sidebar states
  const [selectedTableStyle, setSelectedTableStyle] = useState<string>("purpleWhite");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  // marquee selection state
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectionStartRef = useRef<{ x: number; y: number } | null>(null);
  const [selectionRect, setSelectionRect] = useState<{ active: boolean; x: number; y: number; w: number; h: number }>({ active: false, x: 0, y: 0, w: 0, h: 0 });

  // group-drag refs
  const groupStartPositionsRef = useRef<Record<string, { x: number; y: number }>>({});
  const groupDragAccumRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const [hoveredElement, setHoveredElement] = useState<string | null>(null);

  // table dimensions
  const [tableDimensions, setTableDimensions] = useState<Record<string, { width: number; height: number }>>({
    productsTable: { width: 680, height: Math.max(80, HEADER_HEIGHT + initialProducts.length * ROW_HEIGHT + CONTROLS_HEIGHT) }
  });
  const [resizing, setResizing] = useState<ResizeState>(null);

  // z-index values lowered so app topbar (Layout) stays above canvas elements
  const zDefault = 1;
  const zSelected = 5;
  const zSelectionRect = 2;

  // Avoid findDOMNode warning in StrictMode: provide a nodeRef to react-draggable
  const nodeRefs = useRef<Record<string, React.RefObject<HTMLDivElement>>>({});
  const getNodeRef = (id: string) => {
    if (!nodeRefs.current[id]) nodeRefs.current[id] = React.createRef<HTMLDivElement>();
    return nodeRefs.current[id];
  };

  // Responsive: collapse sidebar if viewport not wide enough to comfortably show canvas + sidebar
  const theme = useTheme();
  const isNarrow = useMediaQuery(`(max-width:${794 + SIDEBAR_WIDTH + 120}px)`);
  useEffect(() => {
    if (isNarrow) setSidebarOpen(false);
    else setSidebarOpen(true);
  }, [isNarrow]);

  const handleDragStart = (id: string) => {
    const isSelected = selectedElements.includes(id);
    const toStart = isSelected ? selectedElements : [id];
    const startPositions: Record<string, { x: number; y: number }> = {};
    elements.forEach(el => {
      if (toStart.includes(el.id)) startPositions[el.id] = { x: el.x, y: el.y };
    });
    groupStartPositionsRef.current = startPositions;
    groupDragAccumRef.current = { dx: 0, dy: 0 };
    if (!isSelected) setSelectedElements([id]);
  };

  const handleDrag = (_e: any, data: any) => {
    groupDragAccumRef.current.dx += data.deltaX;
    groupDragAccumRef.current.dy += data.deltaY;
    const accum = groupDragAccumRef.current;
    const startPositions = groupStartPositionsRef.current;
    setElements(prev =>
      prev.map(el => {
        if (selectedElements.includes(el.id) && startPositions[el.id]) {
          return {
            ...el,
            x: startPositions[el.id].x + accum.dx,
            y: startPositions[el.id].y + accum.dy
          };
        }
        return el;
      })
    );
  };

  const handleDragStop = () => {
    groupStartPositionsRef.current = {};
    groupDragAccumRef.current = { dx: 0, dy: 0 };
  };

  const onDraggableStart = (id: string) => (_e: any) => handleDragStart(id);
  const onDraggableDrag = (id: string) => (e: any, data: any) => handleDrag(e, data);
  const onDraggableStop = (id: string) => (_e: any, _data: any) => handleDragStop();

  const handleTextChange = (id: string, newText: string) => {
    setElements(prev => prev.map(el => el.id === id ? { ...el, text: newText } : el));
  };

  const handleProductChange = (id: string, field: keyof Product, value: string | number) => {
    setProducts(prev =>
      prev.map((product) =>
        product.id === id ? { ...product, [field]: value } : product
      )
    );
  };

  const calculateTotals = () => {
    const subtotal = products.reduce((sum, product) => sum + product.quantity * product.price, 0);
    const tax = subtotal * 0.20;
    const total = subtotal + tax;
    setElements(prev =>
      prev.map(el => {
        if (el.id === "subtotal") return { ...el, text: `Subtotal: $${subtotal.toFixed(2)}` };
        if (el.id === "tax") return { ...el, text: `Tax (20%): $${tax.toFixed(2)}` };
        if (el.id === "total") return { ...el, text: `Total TTC: $${total.toFixed(2)}` };
        return el;
      })
    );
  };

  useEffect(() => { calculateTotals(); }, [products]);

  const handleOpenDialog = (element: InvoiceElement) => {
    setCurrentElement(element);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => setDialogOpen(false);

  const handleSaveElement = () => {
    if (currentElement) setElements(prev => prev.map(el => el.id === currentElement.id ? currentElement : el));
    handleCloseDialog();
  };

  const handleDeleteElement = (id: string) => setElements(prev => prev.filter(el => el.id !== id));

  const addProduct = () => {
    const newId = (products.length + 1).toString();
    setProducts(prev => [...prev, { id: newId, description: "New Product", quantity: 1, unit: "pcs", price: 0 }]);
  };

  const deleteProduct = (id: string) => setProducts(prev => prev.filter(product => product.id !== id));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Shift') setIsShiftPressed(true); if (e.key === 'Control') setIsCtrlPressed(true); };
    const handleKeyUp = (e: KeyboardEvent) => { if (e.key === 'Shift') setIsShiftPressed(false); if (e.key === 'Control') setIsCtrlPressed(false); };
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('.MuiDialog-root') || target.closest('.MuiMenu-root') || target.closest('.MuiPopover-root')) return;
      if (!target.closest('[data-invoice-element]')) { setSelectedElements([]); setContextMenu(null); }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    document.addEventListener('click', handleClickOutside);
    return () => { window.removeEventListener('keydown', handleKeyDown); window.removeEventListener('keyup', handleKeyUp); document.removeEventListener('click', handleClickOutside); };
  }, []);

  const handleDoubleClick = (element: InvoiceElement) => {
    if (element.id.includes('company')) {
      setEditDialogData({ type: 'company', fields: { name: elements.find(el => el.id === 'companyName')?.text || '', id: elements.find(el => el.id === 'companyId')?.text || '' } });
    } else if (element.id.includes('buyer')) {
      setEditDialogData({ type: 'buyer', fields: { name: elements.find(el => el.id === 'buyerName')?.text || '', id: elements.find(el => el.id === 'buyerId')?.text || '' } });
    } else if (element.id === 'date') {
      setEditDialogData({ type: 'date', fields: { date: dateTime.date, time: dateTime.time } });
    } else if (element.id === 'productsTable') {
      setEditDialogData({ type: 'invoice', fields: { info: 'Products table (edit rows inline)' } });
    }
  };

  // marquee selection
  const onContainerMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-invoice-element]') || target.closest('.MuiDialog-root') || target.closest('.MuiMenu-root')) return;
    if (e.button !== 0 && e.button !== 2) return;
    e.preventDefault();
    const rect = containerRef.current!.getBoundingClientRect();
    const startX = e.clientX - rect.left;
    const startY = e.clientY - rect.top;
    selectionStartRef.current = { x: startX, y: startY };
    setSelectionRect({ active: true, x: startX, y: startY, w: 0, h: 0 });
  };

  const onContainerMouseMove = (e: React.MouseEvent) => {
    if (!selectionStartRef.current) return;
    const rect = containerRef.current!.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    const start = selectionStartRef.current;
    const x = Math.min(start.x, currentX);
    const y = Math.min(start.y, currentY);
    const w = Math.abs(currentX - start.x);
    const h = Math.abs(currentY - start.y);
    setSelectionRect({ active: true, x, y, w, h });
  };

  const onContainerMouseUp = () => {
    if (!selectionStartRef.current) return;
    const rect = selectionRect;
    const selected: string[] = [];
    elements.forEach(el => {
      const dim = el.id === 'productsTable'
        ? tableDimensions.productsTable || { width: 680, height: Math.max(80, HEADER_HEIGHT + products.length * ROW_HEIGHT + CONTROLS_HEIGHT) }
        : { width: 140, height: 24 };
      const elRect = { x: el.x, y: el.y, w: dim.width, h: dim.height };
      const intersects = !(elRect.x > rect.x + rect.w || elRect.x + elRect.w < rect.x || elRect.y > rect.y + rect.h || elRect.y + elRect.h < rect.y);
      if (intersects) selected.push(el.id);
    });
    if (selected.length) setSelectedElements(selected);
    else setSelectedElements([]);
    selectionStartRef.current = null;
    setSelectionRect({ active: false, x: 0, y: 0, w: 0, h: 0 });
  };

  const toggleLock = (id: string) => setElements(prev => prev.map(el => el.id === id ? { ...el, locked: !el.locked } : el));

  // FIX for right-click: make sure right-click selects/toggles target before opening menu
  const handleContextMenu = (event: React.MouseEvent, elementId: string) => {
    event.preventDefault();
    event.stopPropagation();
    let newSelection: string[] = [];
    if (isShiftPressed || isCtrlPressed) {
      // toggle in current selection
      setSelectedElements(prev => {
        newSelection = prev.includes(elementId) ? prev.filter(id => id !== elementId) : [...prev, elementId];
        return newSelection;
      });
    } else {
      newSelection = [elementId];
      setSelectedElements(newSelection);
    }
    setContextMenu({ x: event.clientX, y: event.clientY, elementId });
  };

  const handleElementSelect = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (isShiftPressed || isCtrlPressed) {
      setSelectedElements(prev => prev.includes(id) ? prev.filter(el => el !== id) : [...prev, id]);
    } else {
      setSelectedElements([id]);
    }
  };

  const handleStyleChange = (style: keyof ElementStyle) => {
    setElements(prev => prev.map(el => selectedElements.includes(el.id) ? { ...el, style: { ...el.style, [style]: !el.style?.[style] } } : el));
    setContextMenu(null);
  };

  // helper to build MUI sx for cells/headers based on selected style
  const activeStyle = tableStyles[selectedTableStyle] || tableStyles.purpleWhite;

  // --- Resizing logic ---
  const startResize = (e: React.MouseEvent, id: string, dir: ResizeDir) => {
    e.stopPropagation();
    e.preventDefault();
    const size = tableDimensions[id] || { width: 680, height: Math.max(80, HEADER_HEIGHT + products.length * ROW_HEIGHT + CONTROLS_HEIGHT) };
    setResizing({
      id,
      dir,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: size.width,
      startHeight: size.height
    });
    // ensure this table is selected
    setSelectedElements(prev => prev.includes(id) ? prev : [id]);
  };

  const onWindowMouseMove = (e: MouseEvent) => {
    if (!resizing) return;
    const dx = e.clientX - resizing.startX;
    const dy = e.clientY - resizing.startY;
    setTableDimensions(prev => {
      const current = prev[resizing.id] || { width: 680, height: Math.max(80, HEADER_HEIGHT + products.length * ROW_HEIGHT + CONTROLS_HEIGHT) };
      let newWidth = current.width;
      let newHeight = current.height;
      if (resizing.dir === 'e' || resizing.dir === 'se') newWidth = Math.max(MIN_TABLE_WIDTH, resizing.startWidth + dx);
      if (resizing.dir === 's' || resizing.dir === 'se') {
        const minH = Math.max(80, HEADER_HEIGHT + products.length * ROW_HEIGHT + CONTROLS_HEIGHT);
        newHeight = Math.max(minH, resizing.startHeight + dy);
      }
      return { ...prev, [resizing.id]: { width: newWidth, height: newHeight } };
    });
  };

  const onWindowMouseUp = () => setResizing(null);

  useEffect(() => {
    window.addEventListener("mousemove", onWindowMouseMove);
    window.addEventListener("mouseup", onWindowMouseUp);
    return () => {
      window.removeEventListener("mousemove", onWindowMouseMove);
      window.removeEventListener("mouseup", onWindowMouseUp);
    };
  }, [resizing, products.length]); // products.length affects min height

  return (
    <Layout title="Invoice Editor" description="Edit your invoices">
      {/* Top-level flex: canvas (fixed size) + right sidebar */}
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start", paddingTop: 2 }}>
        {/* Canvas */}
        <Box
          ref={containerRef}
          onMouseDown={onContainerMouseDown}
          onMouseMove={onContainerMouseMove}
          onMouseUp={onContainerMouseUp}
          onContextMenu={(e) => {
            const target = e.target as HTMLElement;
            if (!target.closest('[data-invoice-element]')) e.preventDefault();
          }}
          sx={{
            width: "794px",
            height: "1123px",
            backgroundColor: "white",
            boxShadow: 3,
            position: "relative",
            overflow: "hidden",
            margin: "auto",
            userSelect: selectionRect.active ? "none" : "text"
          }}
        >
          {/* selection rectangle */}
          {selectionRect.active && (
            <div
              style={{
                position: 'absolute',
                left: selectionRect.x,
                top: selectionRect.y,
                width: selectionRect.w,
                height: selectionRect.h,
                backgroundColor: 'rgba(33,150,243,0.12)',
                border: '1px solid rgba(33,150,243,0.7)',
                pointerEvents: 'none',
                zIndex: zSelectionRect
              }}
            />
          )}

          {elements.map(el => {
            // products table element (draggable container with resize handles)
            if (el.id === 'productsTable') {
              const size = tableDimensions[el.id] || { width: 680, height: Math.max(80, HEADER_HEIGHT + products.length * ROW_HEIGHT + CONTROLS_HEIGHT) };
              return (
                <Draggable
                  key={el.id}
                  nodeRef={getNodeRef(el.id)}
                  position={{ x: el.x, y: el.y }}
                  onStart={onDraggableStart(el.id)}
                  onDrag={onDraggableDrag(el.id)}
                  onStop={onDraggableStop(el.id)}
                  disabled={!!el.locked || (resizing?.id === el.id)}
                >
                  <div
                    ref={getNodeRef(el.id)}
                    data-invoice-element
                    // Moved mouse events to a wrapper that also covers the lock icon area
                    onMouseEnter={() => setHoveredElement(el.id)}
                    onMouseLeave={() => setHoveredElement(prev => prev === el.id ? null : prev)}
                    onClick={(e) => handleElementSelect(el.id, e)}
                    onContextMenu={(e) => handleContextMenu(e, el.id)}
                    onDoubleClick={() => handleDoubleClick(el)}
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      transform: `translate(0px, 0px)` ,
                      zIndex: selectedElements.includes(el.id) ? zSelected : zDefault,
                      width: size.width,
                      display: "inline-block",
                      paddingRight: 48 // ← Add padding to keep lock button hover area inside container
                    }}
                  >
                    <div style={{
                      border: el.locked ? '2px solid #003e79' : (selectedElements.includes(el.id) ? '2px solid #2196f3' : '1px dashed transparent'),
                      padding: 6,
                      background: activeStyle.container?.backgroundColor || 'white',
                      display: 'inline-block',
                      width: size.width,
                      height: size.height,
                      position: 'relative'
                    }}>

                      {/* Lock/unlock button */}
                      <div
                        style={{
                          position: 'absolute',
                          right: -36,
                          top: 2,
                          width: 36,
                          height: 36,
                          display: hoveredElement === el.id ? 'flex' : 'none',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'transparent'
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={(ev) => {
                            ev.stopPropagation();
                            toggleLock(el.id);
                          }}
                          aria-label={el.locked ? 'unlock table' : 'lock table'}
                        >
                          {el.locked ? <LockIcon fontSize="small" /> : <LockOpenIcon fontSize="small" />}
                        </IconButton>
                      </div>

                      {/* Table itself */}
                      <TableContainer sx={{ ...activeStyle.container, height: "100%" }}>
                        <Table size="small" sx={{ borderCollapse: 'separate' }}>
                          <TableHead>
                            <TableRow>
                              <TableCell sx={{ ...activeStyle.header }}>Description</TableCell>
                              <TableCell sx={{ ...activeStyle.header }}>Quantity</TableCell>
                              <TableCell sx={{ ...activeStyle.header }}>Unit</TableCell>
                              <TableCell sx={{ ...activeStyle.header }}>Price</TableCell>
                              <TableCell sx={{ ...activeStyle.header }}>Total</TableCell>
                              <TableCell sx={{ ...activeStyle.header }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {products.map(product => (
                              <TableRow key={product.id}>
                                <TableCell sx={{ ...activeStyle.cell }}>
                                  <div contentEditable suppressContentEditableWarning onBlur={(e) => handleProductChange(product.id, "description", e.currentTarget.textContent || "")}>
                                    {product.description}
                                  </div>
                                </TableCell>
                                <TableCell sx={{ ...activeStyle.cell }}>
                                  <div contentEditable suppressContentEditableWarning onBlur={(e) => handleProductChange(product.id, "quantity", Number(e.currentTarget.textContent))}>
                                    {product.quantity}
                                  </div>
                                </TableCell>
                                <TableCell sx={{ ...activeStyle.cell }}>
                                  <div contentEditable suppressContentEditableWarning onBlur={(e) => handleProductChange(product.id, "unit", e.currentTarget.textContent || "")}>
                                    {product.unit}
                                  </div>
                                </TableCell>
                                <TableCell sx={{ ...activeStyle.cell }}>
                                  <div contentEditable suppressContentEditableWarning onBlur={(e) => handleProductChange(product.id, "price", Number(e.currentTarget.textContent))}>
                                    {product.price}
                                  </div>
                                </TableCell>
                                <TableCell sx={{ ...activeStyle.cell }}>${(product.quantity * product.price).toFixed(2)}</TableCell>
                                <TableCell sx={{ ...activeStyle.cell }}>
                                  <IconButton size="small" onClick={() => deleteProduct(product.id)}>
                                    <DeleteIcon />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            ))}
                            <TableRow>
                              <TableCell colSpan={6}>
                                <Button startIcon={<AddIcon />} onClick={addProduct}>Add Product</Button>
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>

                      {/* Resize handles stay unchanged */}
                      {/* Right edge */}
                      <div onMouseDown={(e) => startResize(e, el.id, 'e')} style={{ position: "absolute", top: 6, bottom: 6, right: 0, width: 6, cursor: "ew-resize", background: "transparent" }} />
                      {/* Bottom edge */}
                      <div onMouseDown={(e) => startResize(e, el.id, 's')} style={{ position: "absolute", left: 6, right: 6, bottom: 0, height: 6, cursor: "ns-resize", background: "transparent" }} />
                      {/* Bottom-right corner */}
                      <div onMouseDown={(e) => startResize(e, el.id, 'se')} style={{ position: "absolute", bottom: 0, right: 0, width: 16, height: 16, cursor: "nwse-resize", background: "#2196f3", borderRadius: 2 }} title="Resize" />
                    </div>
                  </div>
                </Draggable>

              );
            }

            // normal text elements
            return (
              <Draggable
                key={el.id}
                position={{ x: el.x, y: el.y }}
                onStart={onDraggableStart(el.id)}
                onDrag={onDraggableDrag(el.id)}
                onStop={onDraggableStop(el.id)}
                disabled={!!el.locked}
                nodeRef={getNodeRef(el.id)}
              >
                <div
                  ref={getNodeRef(el.id)}
                  data-invoice-element
                  style={{ position: "absolute", left: 0, top: 0, transform: `translate(0px, 0px)`, zIndex: selectedElements.includes(el.id) ? zSelected : zDefault }}
                >
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    data-invoice-element
                    onMouseEnter={() => setHoveredElement(el.id)}
                    onMouseLeave={() => setHoveredElement(prev => prev === el.id ? null : prev)}
                    onClick={(e) => handleElementSelect(el.id, e)}
                    onContextMenu={(e) => handleContextMenu(e, el.id)}
                    onBlur={(e) => handleTextChange(el.id, e.currentTarget.textContent || "")}
                    onDoubleClick={() => handleDoubleClick(el)}
                    style={{
                      position: "relative",
                      cursor: el.locked ? "default" : "move",
                      padding: "4px 6px",
                      border: el.locked
                        ? "2px solid #003e79"
                        : (selectedElements.includes(el.id)
                            ? "2px solid #2196f3"
                            : "1px dashed transparent"),
                      fontSize: "14px",
                      minWidth: "50px",
                      userSelect: "text",
                      backgroundColor: "transparent",
                      display: "inline-block",

                      /*  Apply selected styles here */
                      fontWeight: el.style?.bold ? "bold" : "normal",
                      fontStyle: el.style?.italic ? "italic" : "normal",
                      textDecoration: el.style?.underline ? "underline" : "none",
                      color: el.style?.color || "#000000",
                    }}
                  >
                    {el.text}
                    <div style={{ position: 'absolute', right: -28, top: 2, display: hoveredElement === el.id ? 'block' : 'none' }}>
                      <IconButton size="small" onClick={(ev) => { ev.stopPropagation(); toggleLock(el.id); }}>
                        {el.locked ? <LockIcon fontSize="small" /> : <LockOpenIcon fontSize="small" />}
                      </IconButton>
                    </div>
                  </div>
                </div>
              </Draggable>
            );
          })}

          <Dialog open={dialogOpen} onClose={handleCloseDialog}>
            <DialogTitle>Edit Element</DialogTitle>
            <DialogContent>
              <TextField autoFocus margin="dense" label="Text" type="text" fullWidth variant="outlined" value={currentElement?.text || ''} onChange={(e) => setCurrentElement({ ...currentElement!, text: e.target.value })} />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
                <Button onClick={handleCloseDialog} color="primary">Cancel</Button>
                <Button onClick={handleSaveElement} color="primary" variant="contained">Save</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Menu open={Boolean(contextMenu)} onClose={() => setContextMenu(null)} anchorReference="anchorPosition" anchorPosition={contextMenu ? { top: contextMenu.y, left: contextMenu.x } : undefined}>
            <MenuItem onClick={() => handleStyleChange('bold')}><FormatBoldIcon /> Bold</MenuItem>
            <MenuItem onClick={() => handleStyleChange('italic')}><FormatItalicIcon /> Italic</MenuItem>
            <MenuItem onClick={() => handleStyleChange('underline')}><FormatUnderlinedIcon /> Underline</MenuItem>
            <MenuItem onClick={() => { if (!contextMenu) return; setColorPicker({ open: true, elementId: contextMenu.elementId }); setContextMenu(null); }}>Color</MenuItem>
          </Menu>

          <Dialog open={Boolean(colorPicker)} onClose={() => setColorPicker(null)}>
            <DialogContent>
              <SketchPicker color={elements.find(el => el.id === colorPicker?.elementId)?.style?.color || '#000000'} onChange={(color) => {
                setElements(prev => prev.map(el => el.id === colorPicker?.elementId ? { ...el, style: { ...el.style, color: color.hex } } : el));
              }} />
            </DialogContent>
          </Dialog>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Dialog open={Boolean(editDialogData)} onClose={() => setEditDialogData(null)} maxWidth="sm" fullWidth>
              <DialogTitle>
                {editDialogData?.type === 'company' ? 'Edit Company Information' :
                  editDialogData?.type === 'buyer' ? 'Edit Buyer Information' :
                    editDialogData?.type === 'date' ? 'Edit Date and Time' : 'Edit Information'}
              </DialogTitle>
              <DialogContent>
                {editDialogData?.type === 'date' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
                    <DatePicker label="Date" value={dateTime.date} onChange={(newDate) => { if (newDate) setDateTime(prev => ({ ...prev, date: newDate })); }} />
                    <TimePicker label="Time" value={dateTime.time} onChange={(newTime) => { if (newTime) setDateTime(prev => ({ ...prev, time: newTime })); }} />
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
                    {Object.entries(editDialogData?.fields || {}).map(([key, value]) => (
                      <TextField key={key} fullWidth label={key.charAt(0).toUpperCase() + key.slice(1)} value={String(value)} onChange={(e) => setEditDialogData(prev => prev ? { ...prev, fields: { ...prev.fields, [key]: e.target.value } } : null)} />
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
                  <Button onClick={() => setEditDialogData(null)} color="inherit">Cancel</Button>
                  <Button onClick={() => {
                    if (editDialogData?.type === 'date') {
                      const formatted = `${dateTime.date.format('YYYY-MM-DD')} ${dateTime.time.format('HH:mm')}`;
                      setElements(prev => prev.map(el => el.id === 'date' ? { ...el, text: `Date: ${formatted}` } : el));
                    } else if (editDialogData) {
                      const updates = Object.entries(editDialogData.fields).map(([key, value]) => ({ id: `${editDialogData.type}${key.charAt(0).toUpperCase() + key.slice(1)}`, text: `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}` }));
                      setElements(prev => prev.map(el => {
                        const u = updates.find(u => u.id === el.id);
                        return u ? { ...el, text: u.text } : el;
                      }));
                    }
                    setEditDialogData(null);
                  }} variant="contained" color="primary">Save</Button>
                </div>
              </DialogContent>
            </Dialog>
          </LocalizationProvider>
        </Box>

        {/* Right Sidebar (collapsible) */}
        <Collapse in={sidebarOpen} orientation="horizontal" timeout={260}>
          <Card sx={{
            width: SIDEBAR_WIDTH,
            height: "1123px",
            borderLeft: "1px solid #ddd",
            boxShadow: "-2px 0 6px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            alignSelf: "flex-start",
            overflow: "auto",
            p: 0
          }}>
            <CardContent sx={{ pb: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Box component="h3" sx={{ m: 0, fontSize: 18 }}>Table Styles</Box>
                <IconButton size="small" onClick={() => setSidebarOpen(false)} aria-label="collapse sidebar">
                  <ChevronRight />
                </IconButton>
              </Box>

              <List>
                {Object.entries(tableStyles).map(([key, styleObj]) => (
                  <ListItem key={key} disablePadding>
                    <ListItemButton selected={selectedTableStyle === key} onClick={() => setSelectedTableStyle(key)}>
                      <ListItemText primary={styleObj.displayName} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>

              <Box sx={{ mt: 2 }}>
                <Button fullWidth variant="outlined" onClick={() => {
                  setSelectedTableStyle("purpleWhite");
                }}>Reset Style</Button>
              </Box>
            </CardContent>
          </Card>
        </Collapse>

        {/* Expand FAB when collapsed */}
        {!sidebarOpen && (
          <Fab
            color="primary"
            onClick={() => setSidebarOpen(true)}
            sx={{
              position: "fixed",
              bottom: 24,
              right: 24,
              boxShadow: "0px 4px 12px rgba(0,0,0,0.3)",
              zIndex: 1400
            }}
            aria-label="open styles"
          >
            <ChevronLeft />
          </Fab>
        )}
      </Box>
    </Layout>
  );
};

export default InvoiceEditor;
