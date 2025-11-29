import React, { useMemo, useState, forwardRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Fab,
  useTheme,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Slide,
} from "@mui/material";

import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import NoteAddIcon from "@mui/icons-material/NoteAdd";

import { DataGrid, type GridColDef } from "@mui/x-data-grid";

// ---------------------- Sample data ----------------------
const purchaseOperations = [
  { name: "Purchase A", date: "2023-10-01", id: 2223 },
  { name: "Purchase B", date: "2023-10-20", id: 2224 },
  { name: "Purchase C", date: "2023-11-13", id: 2225 },
];

const salesReports = [
  { id: 3232, date: "2023-10-25", note: "good sales" },
  { id: 3888, date: "2023-11-12", note: "bad sales" },
  { id: 3900, date: "2023-12-05", note: "average sales" },
];

// ---------------------- Types ----------------------
type Purchase = typeof purchaseOperations[number];
type Sale = typeof salesReports[number];

type TimelineEntry = {
  id: string;
  date: string;
  type: "purchase" | "sale";
  title: string;
  subtitle?: string;
  raw: Purchase | Sale;
};

// Slide Transition
const Transition = forwardRef(function Transition(props: any, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// ---------------------- Component ----------------------
const SalesReport: React.FC = () => {
  const theme = useTheme();

  // Merge purchases + sales into a single timeline
  const timelineEntries: TimelineEntry[] = useMemo(() => {
    const buys: TimelineEntry[] = purchaseOperations.map((p) => ({
      id: `p-${p.id}`,
      date: p.date,
      type: "purchase",
      title: p.name,
      subtitle: `Purchase #${p.id}`,
      raw: p,
    }));

    const sales: TimelineEntry[] = salesReports.map((s) => ({
      id: `s-${s.id}`,
      date: s.date,
      type: "sale",
      title: `Sales Report ${s.id}`,
      subtitle: s.note,
      raw: s,
    }));

    return [...buys, ...sales].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, []);

  // DataGrid columns
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 120 },
    { field: "date", headerName: "Date", width: 140 },
    { field: "note", headerName: "Note", width: 140 },
    { field: "type", headerName: "Type", width: 120 },
  ];

  const rows = salesReports.map((s) => ({
    id: s.id,
    date: s.date,
    note: s.note,
    type: "sale",
  }));

  // ---------------------- Dialog state ----------------------
  const [open, setOpen] = useState(false);

  const lastReportDate =
    salesReports.length > 0 ? salesReports[salesReports.length - 1].date : "";

  const [startDate, setStartDate] = useState(lastReportDate);
  const [endDate, setEndDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [notes, setNotes] = useState("");

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleCreate = () => {
    console.log("Created Report:", { startDate, endDate, notes });
    handleClose();
  };

  // ---------------------- Render ----------------------
  return (
    <Box sx={{ flexGrow: 1, display: "flex", gap: 2, height: "calc(100vh - 96px)", p: 2 }}>
      {/* LEFT: Timeline */}
      <Paper sx={{ width: "37%", overflowY: "auto", p: 2 }} elevation={2}>
        <Typography variant="h6" gutterBottom>
          Recent activity
        </Typography>
        <Timeline position="right">
          {timelineEntries.map((entry, idx) => {
            const isPurchase = entry.type === "purchase";
            const Icon = isPurchase ? ShoppingCartIcon : ReceiptLongIcon;

            return (
              <TimelineItem key={entry.id} sx={{ alignItems: "flex-start" }}>
                <TimelineOppositeContent sx={{ m: "6px 16px 0 0" }}>
                  <Typography variant="body2" color="text.secondary">
                    {entry.date}
                  </Typography>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot
                    sx={{
                      cursor: "pointer",
                      boxShadow: 3,
                      border: `2px solid ${theme.palette.background.paper}`,
                    }}
                  >
                    <Icon fontSize="small" />
                  </TimelineDot>
                  {idx < timelineEntries.length - 1 && <TimelineConnector />}
                </TimelineSeparator>
                <TimelineContent sx={{ py: "12px", px: 2 }}>
                  <Box
                    sx={{
                      cursor: "pointer",
                      "&:hover": { backgroundColor: "action.hover" },
                      p: 1,
                      borderRadius: 1,
                    }}
                  >
                    <Typography variant="subtitle2">{entry.title}</Typography>
                    {entry.subtitle && (
                      <Typography variant="body2" color="text.secondary">
                        {entry.subtitle}
                      </Typography>
                    )}
                  </Box>
                </TimelineContent>
              </TimelineItem>
            );
          })}
        </Timeline>
      </Paper>

      {/* RIGHT: DataGrid */}
      <Paper sx={{ flexGrow: 1, p: 2, overflowY: "auto" }} elevation={2}>
        <Typography variant="h6" gutterBottom>
          Recent Sales Reports (detailed)
        </Typography>
        <Box sx={{ height: "100%", minHeight: 400 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[5, 10, 25]}
            initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
          />
        </Box>
      </Paper>

      {/* Floating create button */}
      <Fab
        color="primary"
        aria-label="create-sales-report"
        sx={{ position: "fixed", bottom: 24, right: 24 }}
        onClick={handleOpen}
      >
        <NoteAddIcon />
      </Fab>

      {/* Create Report Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        TransitionComponent={Transition}
        keepMounted
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Create Sales Report</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="Notes"
              multiline
              minRows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleCreate} variant="contained">
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SalesReport;

