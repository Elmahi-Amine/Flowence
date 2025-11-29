import React from "react";
import { Box,Paper,IconButton,InputBase,Divider, Fab} from "@mui/material";
import { DataGrid,type GridColDef } from "@mui/x-data-grid";
import TuneIcon from "@mui/icons-material/Tune";
import SearchIcon from "@mui/icons-material/Search";
import PostAddIcon from '@mui/icons-material/PostAdd';
import FilterListAltIcon from "@mui/icons-material/FilterListAlt";
import {useNavigate} from "react-router-dom";
const OperationTypes ={
    PURCHASE:"purchase",
    SALE :"sale",
    RETURN :"return ",
    EDIT :"edit"
} as const;
type OperationType = (typeof OperationTypes)[keyof typeof OperationTypes];

type Operation ={
    id:number, 
    name:string,
    description:string,
    partner:string,
    date:string,
    type: OperationType, 
    documentPath:string 
}

const operations : Operation []= [
    {id:1, name:"ghghhghg",description:"dkdkd",partner:"hmida",date:"2022-10-01",type: OperationTypes.PURCHASE, documentPath:"" },
    {id:2, name:"ghghhghg",description:"dkdkd",partner:"hmida",date:"2022-10-01",type: OperationTypes.PURCHASE, documentPath:"" },
    {id:3, name:"ghghhghg",description:"dkdkd",partner:"hmida",date:"2022-10-01",type: OperationTypes.PURCHASE, documentPath:"" },
    {id:4, name:"ghghhghg",description:"dkdkd",partner:"hmida",date:"2022-10-01",type: OperationTypes.PURCHASE, documentPath:"" },
    {id:5, name:"ghghhghg",description:"dkdkd",partner:"hmida",date:"2022-10-01",type: OperationTypes.PURCHASE, documentPath:"" }
]

const operationsColumns: GridColDef[] = [
  { field: "id", headerName: "ID", flex: 0.5, minWidth: 80 },
  { field: "name", headerName: "Name", flex: 1, minWidth: 120 },
  { field: "description", headerName: "Description", flex: 2, minWidth: 150 },
  { field: "partner", headerName: "Business Partner", flex: 1, minWidth: 100 },
  { field: "date", headerName: "Date", flex: 1, minWidth: 120 },
  { field: "type", headerName: "Type", flex: 1, minWidth: 120 },
  { field: "documentPath", headerName: "Document", flex: 1.5, minWidth: 140 },
];

const paginationModel = { page: 0, pageSize: 5 };

const Operations : React.FC = () => {
  const navigate = useNavigate();
    return (
        <div style={{flexGrow:1}}>
        {/* Search Bar */}
        <Paper
        component="form"
        sx={{  display: "flex", alignItems: "center", width: "100%", mb: 2 }}
        >
            <IconButton sx={{ p: "10px" }} aria-label="search parameter"><TuneIcon /></IconButton>
            <InputBase sx={{ ml: 1, flex: 1 }} placeholder="Search Product" inputProps={{ "aria-label": "search product" }} />
            <IconButton type="button" sx={{ p: "10px" }} aria-label="search"><SearchIcon /></IconButton>
            <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
            <IconButton color="primary" sx={{ p: "10px" }} aria-label="filter"><FilterListAltIcon /></IconButton>
        </Paper>
        <div style={{ textAlign:"center", alignItems: "center", marginBottom: "20px" }}>
          <Box sx={{ textAlign: "center", marginBottom: 2 }}>
            <Paper
              sx={{
                display: "flex",
                width: "100%",
                overflowX: "auto", // enables horizontal scroll if needed
              }}
            >
              <DataGrid
                rows={operations}
                columns={operationsColumns}
                autoHeight
                disableRowSelectionOnClick
                initialState={{
                  pagination: { paginationModel: { pageSize: 5 } },
                }}
                pageSizeOptions={[5, 10]}
                sx={{
                  border: 0,
                  flexGrow: 1,
                 
                }}
              />
            </Paper>
          </Box>
        </div>
              {/* Floating create button */}
        <Fab
          color="primary"
          aria-label="create-sales-report"
          sx={{ position: "fixed", bottom: 24, right: 24 }}
          onClick={()=>{navigate("/operations/new")}}
        >
          <PostAddIcon />
        </Fab>
        </div>
    );
}
export default Operations;